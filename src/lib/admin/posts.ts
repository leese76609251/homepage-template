/**
 * 게시물 데이터 (서버 전용, 관리자만) — D1 posts 읽기·삭제. 임시저장 글도 모두 다룹니다.
 *
 *   const stats = await getPostStats();      { all, published, draft, monthViews, byCategory: { notice, press, story } }
 *   const list = await getPostList({ category: "press", query: "ESG", page: 2 });
 *   await deletePostRows([3, 5]);            첨부파일·조회 기록·R2 파일까지 함께 삭제
 *   const post = await getPostForEdit(3);    수정 화면용 (임시저장 포함, 없으면 null)
 *   const id = await insertPost(input);  /  await updatePost(3, input);   input은 lib/post.ts validatePost 결과
 *
 * - 모든 함수가 맨 앞에서 requireAdmin()을 호출합니다.
 * - 정렬: 게시일(작성일) 최신순 → 번호 큰 순. 페이지당 10개.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import {
  NEWS_CATEGORIES,
  isNewsCategory,
  isNewsStatus,
  type NewsCategoryId,
  type NewsStatusId,
} from "@/constants/news";
import { todayKst } from "@/lib/date";
import type { PostInput } from "@/lib/post";
import { isMediaUrl, mediaKeys, type UploadedFile } from "@/lib/upload";
import { findUpload, mediaChangeStatements, removeUnusedMedia, sweepMedia } from "./media";
import { requireAdmin } from "./session";

export const POST_PAGE_SIZE = 10;

/** 목록 화면에 넘기는 값 */
export interface PostListItem {
  id: number;
  category: NewsCategoryId;
  title: string;
  /** 게시일 YYYY-MM-DD */
  date: string;
  views: number;
  status: NewsStatusId;
}

export interface PostFilter {
  category?: NewsCategoryId;
  /** 제목 검색어 */
  query?: string;
}

async function db() {
  return (await getCloudflareContext({ async: true })).env.DB;
}

function buildWhere({ category, query }: PostFilter): { sql: string; params: string[] } {
  const conditions: string[] = [];
  const params: string[] = [];
  if (category) {
    conditions.push("category = ?");
    params.push(category);
  }
  if (query) {
    conditions.push("title LIKE ? ESCAPE '\\'");
    params.push(`%${query.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
  }
  return { sql: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "", params };
}

/** 이번 달 1일 (한국 날짜) YYYY-MM-01 */
const monthStartKst = () => `${todayKst().slice(0, 8)}01`;

export async function getPostStats() {
  await requireAdmin();
  const database = await db();
  const [groups, month] = await database.batch<{ category?: string; status?: string; n: number }>([
    database.prepare("SELECT category, status, COUNT(*) AS n FROM posts GROUP BY category, status"),
    database.prepare("SELECT COALESCE(SUM(views), 0) AS n FROM post_views_daily WHERE day >= ?").bind(monthStartKst()),
  ]);

  const byCategory = Object.fromEntries(NEWS_CATEGORIES.map((c) => [c.id, 0])) as Record<NewsCategoryId, number>;
  const stats = { all: 0, published: 0, draft: 0, monthViews: month.results[0]?.n ?? 0, byCategory };
  for (const { category, status, n } of groups.results) {
    stats.all += n;
    if (status === "published") stats.published += n;
    else stats.draft += n;
    if (isNewsCategory(category)) byCategory[category] += n;
  }
  return stats;
}

export async function getPostList(filter: PostFilter & { page: number }) {
  await requireAdmin();
  const { sql, params } = buildWhere(filter);
  const database = await db();

  const total =
    (await database.prepare(`SELECT COUNT(*) AS n FROM posts ${sql}`).bind(...params).first<{ n: number }>())?.n ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / POST_PAGE_SIZE));
  const page = Math.min(Math.max(1, filter.page), totalPages);

  const { results } = await database
    .prepare(
      `SELECT id, category, title, published_at, views, status FROM posts ${sql} ORDER BY published_at DESC, id DESC LIMIT ? OFFSET ?`,
    )
    .bind(...params, POST_PAGE_SIZE, (page - 1) * POST_PAGE_SIZE)
    .all<{ id: number; category: string; title: string; published_at: string; views: number; status: string }>();

  const items: PostListItem[] = results.map((row) => ({
    id: row.id,
    category: isNewsCategory(row.category) ? row.category : "notice",
    title: row.title,
    date: row.published_at,
    views: row.views,
    status: isNewsStatus(row.status) ? row.status : "draft",
  }));

  return { items, total, page, totalPages };
}

/**
 * 게시물 삭제. 지운 개수를 돌려줍니다.
 * 썸네일·본문 이미지·첨부파일 원본도 R2에서 지웁니다(다른 글이 쓰는 파일과 public 폴더의 예시 파일은 남김).
 */
export async function deletePostRows(ids: number[]): Promise<number> {
  await requireAdmin();
  if (ids.length === 0) return 0;
  const database = await db();
  const marks = ids.map(() => "?").join(", ");
  const [posts, files] = await database.batch<{ body?: string | null; thumbnail?: string | null; url?: string }>([
    database.prepare(`SELECT body, thumbnail FROM posts WHERE id IN (${marks})`).bind(...ids),
    database.prepare(`SELECT url FROM post_attachments WHERE post_id IN (${marks})`).bind(...ids),
  ]);
  const keys = mediaKeys(...posts.results.flatMap((row) => [row.body, row.thumbnail]), ...files.results.map((row) => row.url));

  const results = await database.batch([
    database.prepare(`DELETE FROM post_attachments WHERE post_id IN (${marks})`).bind(...ids),
    database.prepare(`DELETE FROM post_views_daily WHERE post_id IN (${marks})`).bind(...ids),
    database.prepare(`DELETE FROM posts WHERE id IN (${marks})`).bind(...ids),
    ...mediaChangeStatements(database, keys, []),
  ]);
  try {
    await removeUnusedMedia(keys);
  } catch (error) {
    // 글은 이미 지워졌습니다. 파일은 대기열에 남아 있어 나중에 다시 정리합니다.
    console.error("[admin] 삭제한 게시물의 파일 정리 실패", error);
  }
  return results[2].meta.changes ?? 0;
}

/** 수정 화면에 넘기는 값 */
export interface PostEditData {
  id: number;
  category: NewsCategoryId;
  title: string;
  /** Tiptap JSON 문자열 */
  body: string | null;
  status: NewsStatusId;
  pinned: boolean;
  publishedAt: string;
  thumbnail: string | null;
  attachments: { id: number; name: string; url: string; size: number }[];
}

export async function getPostForEdit(id: number): Promise<PostEditData | null> {
  await requireAdmin();
  const database = await db();
  const [post, files] = await database.batch<Record<string, unknown>>([
    database.prepare("SELECT * FROM posts WHERE id = ?").bind(id),
    database.prepare("SELECT id, name, url, size FROM post_attachments WHERE post_id = ? ORDER BY sort_order, id").bind(id),
  ]);
  const row = post.results[0] as
    | { id: number; category: string; title: string; body: string | null; status: string; pinned: number; published_at: string; thumbnail: string | null }
    | undefined;
  if (!row) return null;
  return {
    id: row.id,
    category: isNewsCategory(row.category) ? row.category : "notice",
    title: row.title,
    body: row.body,
    status: isNewsStatus(row.status) ? row.status : "draft",
    pinned: row.pinned === 1,
    publishedAt: row.published_at,
    thumbnail: row.thumbnail,
    attachments: files.results as PostEditData["attachments"],
  };
}

/** 저장하려는 파일이 R2에 없을 때 (오래 열어 두어 정리됐거나 잘못된 주소) */
export class MissingMediaError extends Error {}

/** 주소 → 저장할 첨부파일(이름·크기). 이름과 크기는 화면 값이 아니라 DB·R2에 있는 값을 씁니다. */
async function resolveAttachments(urls: string[], current: UploadedFile[]): Promise<UploadedFile[]> {
  return Promise.all(
    urls.map(async (url) => {
      const file = current.find((item) => item.url === url) ?? (await findUpload(url));
      if (!file) throw new MissingMediaError("첨부파일을 찾을 수 없습니다. 해당 파일을 빼고 다시 올려 주세요.");
      return file;
    }),
  );
}

function checkThumbnail(url: string | null, current: string | null) {
  if (url && url !== current && !isMediaUrl(url)) throw new MissingMediaError("썸네일 이미지를 다시 올려 주세요.");
}

const usedKeys = (body: string | null, thumbnail: string | null, files: UploadedFile[]) =>
  mediaKeys(body, thumbnail, ...files.map((file) => file.url));

/** 새 게시물. 만든 id를 돌려줍니다. */
export async function insertPost(input: PostInput): Promise<number> {
  await requireAdmin();
  checkThumbnail(input.thumbnail, null);
  const files = await resolveAttachments(input.attachments, []);
  const database = await db();
  // batch는 한 번에 처리되므로(중간에 다른 저장이 끼지 않음) 방금 넣은 글의 id는 MAX(id)입니다.
  const [created] = await database.batch<{ id: number }>([
    database
      .prepare(
        "INSERT INTO posts (category, title, body, status, pinned, published_at, thumbnail) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id",
      )
      .bind(input.category, input.title, input.body, input.status, input.pinned ? 1 : 0, input.publishedAt, input.thumbnail),
    ...files.map((file, index) =>
      database
        .prepare("INSERT INTO post_attachments (post_id, name, url, size, sort_order) SELECT MAX(id), ?, ?, ?, ? FROM posts")
        .bind(file.name, file.url, file.size, index),
    ),
    ...mediaChangeStatements(database, [], usedKeys(input.body, input.thumbnail, files)),
  ]);
  const id = created.results[0]?.id;
  if (!id) throw new Error("게시물을 만들지 못했습니다.");
  await sweepMedia();
  return id;
}

/** 게시물 수정. 없는 글이면 false */
export async function updatePost(id: number, input: PostInput): Promise<boolean> {
  await requireAdmin();
  const current = await getPostForEdit(id);
  if (!current) return false;
  checkThumbnail(input.thumbnail, current.thumbnail);
  const files = await resolveAttachments(input.attachments, current.attachments);
  const database = await db();
  await database.batch([
    database
      .prepare(
        "UPDATE posts SET category = ?, title = ?, body = ?, status = ?, pinned = ?, published_at = ?, thumbnail = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?",
      )
      .bind(input.category, input.title, input.body, input.status, input.pinned ? 1 : 0, input.publishedAt, input.thumbnail, id),
    database.prepare("DELETE FROM post_attachments WHERE post_id = ?").bind(id),
    ...files.map((file, index) =>
      database
        .prepare("INSERT INTO post_attachments (post_id, name, url, size, sort_order) VALUES (?, ?, ?, ?, ?)")
        .bind(id, file.name, file.url, file.size, index),
    ),
    ...mediaChangeStatements(
      database,
      usedKeys(current.body, current.thumbnail, current.attachments),
      usedKeys(input.body, input.thumbnail, files),
    ),
  ]);
  await sweepMedia();
  return true;
}
