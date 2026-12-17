/**
 * 뉴스 데이터 (서버 전용, 공개) — D1 posts에서 '게시' 상태 글만 읽습니다. 임시저장 글은 보이지 않습니다.
 *
 *   const list = await getNewsList({ category: "press", query: "ESG", page: 2, pageSize: 9 });
 *   const post = await getNewsPost(23);                      없거나 임시저장이면 null
 *   const { prev, next } = await getAdjacentNews(post);      이전글(더 오래된 글)·다음글(더 최신 글)
 *   const latest = await getLatestNews(3, [23]);             최신 n개 (제외할 id)
 *   await recordNewsView(23);                                조회수 +1 (누적·날짜별)
 *
 * 정렬: 목록은 상단 고정 → 게시일 최신순. 최신 글·이전/다음글은 게시일 기준(고정 무시).
 * 읽는 함수는 요청마다 D1을 조회합니다(connection). 관리자에서 저장하면 새로고침 없이 바로 반영됩니다.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { connection } from "next/server";
import { isNewsCategory, type NewsCategoryId, type NewsListItem, type NewsPost } from "@/constants/news";
import { todayKst } from "@/lib/date";
import { formatFileSize, getFileFormat } from "@/lib/file";
import { parseRichText } from "@/lib/rich-text";

interface PostRow {
  id: number;
  category: string;
  title: string;
  body: string | null;
  thumbnail: string | null;
  published_at: string;
  views: number;
}

const LIST_COLUMNS = "id, category, title, thumbnail, published_at";

/** 빌드 때 미리 그리지 않고 요청 때 조회합니다(정적 캐시가 없어 미리 그리면 새 글이 안 보임). */
async function db() {
  await connection();
  return (await getCloudflareContext({ async: true })).env.DB;
}

function toListItem(row: Pick<PostRow, "id" | "category" | "title" | "thumbnail" | "published_at">): NewsListItem {
  return {
    id: row.id,
    category: isNewsCategory(row.category) ? row.category : "notice",
    title: row.title,
    date: row.published_at,
    image: row.thumbnail,
  };
}

export async function getNewsList({
  category,
  query,
  page,
  pageSize,
}: {
  category?: NewsCategoryId;
  query?: string;
  page: number;
  pageSize: number;
}) {
  const conditions = ["status = 'published'"];
  const params: string[] = [];
  if (category) {
    conditions.push("category = ?");
    params.push(category);
  }
  if (query) {
    conditions.push("title LIKE ? ESCAPE '\\'");
    params.push(`%${query.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
  }
  const where = `WHERE ${conditions.join(" AND ")}`;
  const database = await db();

  const total =
    (await database.prepare(`SELECT COUNT(*) AS n FROM posts ${where}`).bind(...params).first<{ n: number }>())?.n ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);

  const { results } = await database
    .prepare(
      `SELECT ${LIST_COLUMNS} FROM posts ${where} ORDER BY pinned DESC, published_at DESC, id DESC LIMIT ? OFFSET ?`,
    )
    .bind(...params, pageSize, (current - 1) * pageSize)
    .all<PostRow>();

  return { items: results.map(toListItem), total, page: current, totalPages };
}

export async function getNewsPost(id: number): Promise<NewsPost | null> {
  const database = await db();
  const row = await database
    .prepare("SELECT * FROM posts WHERE id = ? AND status = 'published'")
    .bind(id)
    .first<PostRow>();
  if (!row) return null;

  const { results: files } = await database
    .prepare("SELECT name, url, size FROM post_attachments WHERE post_id = ? ORDER BY sort_order, id")
    .bind(id)
    .all<{ name: string; url: string; size: number }>();

  return {
    ...toListItem(row),
    views: row.views,
    body: parseRichText(row.body),
    attachments: files.map((file) => ({
      name: file.name,
      href: file.url,
      format: getFileFormat(file.name),
      size: formatFileSize(file.size),
    })),
  };
}

export async function getAdjacentNews(post: Pick<NewsListItem, "id" | "date">) {
  const database = await db();
  const [prev, next] = await Promise.all([
    database
      .prepare(
        `SELECT ${LIST_COLUMNS} FROM posts WHERE status = 'published' AND (published_at < ?1 OR (published_at = ?1 AND id < ?2)) ORDER BY published_at DESC, id DESC LIMIT 1`,
      )
      .bind(post.date, post.id)
      .first<PostRow>(),
    database
      .prepare(
        `SELECT ${LIST_COLUMNS} FROM posts WHERE status = 'published' AND (published_at > ?1 OR (published_at = ?1 AND id > ?2)) ORDER BY published_at ASC, id ASC LIMIT 1`,
      )
      .bind(post.date, post.id)
      .first<PostRow>(),
  ]);
  return { prev: prev ? toListItem(prev) : undefined, next: next ? toListItem(next) : undefined };
}

export async function getLatestNews(count: number, excludeIds: readonly number[] = []): Promise<NewsListItem[]> {
  const ids = excludeIds.filter((id) => id > 0);
  const exclude = ids.length ? `AND id NOT IN (${ids.map(() => "?").join(", ")})` : "";
  const { results } = await (await db())
    .prepare(
      `SELECT ${LIST_COLUMNS} FROM posts WHERE status = 'published' ${exclude} ORDER BY published_at DESC, id DESC LIMIT ?`,
    )
    .bind(...ids, count)
    .all<PostRow>();
  return results.map(toListItem);
}

/** 조회수 +1 (게시 상태 글만). 누적(posts.views)과 날짜별(post_views_daily)을 함께 올립니다. */
export async function recordNewsView(id: number): Promise<boolean> {
  const database = (await getCloudflareContext({ async: true })).env.DB;
  const result = await database
    .prepare("UPDATE posts SET views = views + 1 WHERE id = ? AND status = 'published'")
    .bind(id)
    .run();
  if (!result.meta.changes) return false;
  await database
    .prepare(
      "INSERT INTO post_views_daily (post_id, day, views) VALUES (?, ?, 1) ON CONFLICT(post_id, day) DO UPDATE SET views = views + 1",
    )
    .bind(id, todayKst())
    .run();
  return true;
}
