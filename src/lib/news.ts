/**
 * 뉴스 데이터 (서버 전용, 공개) — D1 posts에서 '게시' 상태 글만 읽습니다. 임시저장 글은 보이지 않습니다.
 *
 *   const list = await getNewsList({ locale, category: "press", query: "ESG", page: 2, pageSize: 9 });
 *   const post = await getNewsPost(23, locale);              없거나 임시저장이거나 그 언어 버전이 없으면 null
 *   const { prev, next } = await getAdjacentNews(post);      이전글(더 오래된 글)·다음글(더 최신 글), 같은 언어 버전이 있는 글 중에서
 *   const latest = await getLatestNews(locale, 3, [23]);     최신 n개 (제외할 id)
 *   await recordNewsView(23);                                조회수 +1 (누적·날짜별, 모든 언어 합산)
 *   const all = await getNewsSitemapEntries();               사이트맵용: 게시 글 전체의 id·수정일·버전이 있는 언어
 *
 * 언어: 게시물 하나에 언어별 버전을 함께 씁니다. 한국어(기본 언어) 제목·본문은 posts에, 다른 언어는 post_translations에 있습니다.
 *   다른 언어 버전이 없는 글은 그 언어의 목록에 나오지 않습니다. 분류·게시일·썸네일·조회수는 함께 쓰고, 첨부파일은 언어별입니다.
 * 정렬: 목록은 상단 고정 → 게시일 최신순. 최신 글·이전/다음글은 게시일 기준(고정 무시).
 * 읽는 함수는 요청마다 D1을 조회합니다(connection). 관리자에서 저장하면 새로고침 없이 바로 반영됩니다.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { connection } from "next/server";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/constants/locales";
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
  /** 버전이 있는 다른 언어 (쉼표로 구분, 없으면 null) */
  translations: string | null;
}

/** 버전이 있는 언어 목록 (기본 언어 + post_translations) */
const TRANSLATIONS_COLUMN = "(SELECT group_concat(locale) FROM post_translations WHERE post_id = p.id) AS translations";
const toLocales = (translations: string | null): Locale[] => {
  const list = (translations ?? "").split(",");
  return LOCALES.filter((locale) => locale === DEFAULT_LOCALE || list.includes(locale));
};

/**
 * 언어별로 읽을 곳. 기본 언어는 posts의 제목·본문, 다른 언어는 post_translations와 이어 붙입니다(버전이 없는 글은 빠짐).
 * params는 FROM 절의 ? 값이라 다른 조건 값보다 먼저 넣습니다.
 */
function source(locale: Locale) {
  return locale === DEFAULT_LOCALE
    ? { from: "posts p", title: "p.title", body: "p.body", params: [] as string[] }
    : {
        from: "posts p JOIN post_translations t ON t.post_id = p.id AND t.locale = ?",
        title: "t.title",
        body: "t.body",
        params: [locale] as string[],
      };
}

const listColumns = (title: string) => `p.id, p.category, ${title} AS title, p.thumbnail, p.published_at`;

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
  locale,
  category,
  query,
  page,
  pageSize,
}: {
  locale: Locale;
  category?: NewsCategoryId;
  query?: string;
  page: number;
  pageSize: number;
}) {
  const src = source(locale);
  const conditions = ["p.status = 'published'"];
  const params: (string | number)[] = [...src.params];
  if (category) {
    conditions.push("p.category = ?");
    params.push(category);
  }
  if (query) {
    conditions.push(`${src.title} LIKE ? ESCAPE '\\'`);
    params.push(`%${query.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
  }
  const fromWhere = `FROM ${src.from} WHERE ${conditions.join(" AND ")}`;
  const database = await db();

  const total =
    (await database.prepare(`SELECT COUNT(*) AS n ${fromWhere}`).bind(...params).first<{ n: number }>())?.n ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);

  const { results } = await database
    .prepare(
      `SELECT ${listColumns(src.title)} ${fromWhere} ORDER BY p.pinned DESC, p.published_at DESC, p.id DESC LIMIT ? OFFSET ?`,
    )
    .bind(...params, pageSize, (current - 1) * pageSize)
    .all<PostRow>();

  return { items: results.map(toListItem), total, page: current, totalPages };
}

export async function getNewsPost(id: number, locale: Locale): Promise<NewsPost | null> {
  const src = source(locale);
  const database = await db();
  const row = await database
    .prepare(
      `SELECT p.id, p.category, ${src.title} AS title, ${src.body} AS body, p.thumbnail, p.published_at, p.views, ${TRANSLATIONS_COLUMN} FROM ${src.from} WHERE p.id = ? AND p.status = 'published'`,
    )
    .bind(...src.params, id)
    .first<PostRow>();
  if (!row) return null;

  const { results: files } = await database
    .prepare("SELECT name, url, size FROM post_attachments WHERE post_id = ? AND locale = ? ORDER BY sort_order, id")
    .bind(id, locale)
    .all<{ name: string; url: string; size: number }>();

  return {
    ...toListItem(row),
    locale,
    locales: toLocales(row.translations),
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

export async function getNewsSitemapEntries(): Promise<{ id: number; updatedAt: string; locales: Locale[] }[]> {
  const database = await db();
  const { results } = await database
    .prepare(`SELECT p.id, p.updated_at, ${TRANSLATIONS_COLUMN} FROM posts p WHERE p.status = 'published' ORDER BY p.published_at DESC, p.id DESC`)
    .all<{ id: number; updated_at: string; translations: string | null }>();
  return results.map((row) => ({ id: row.id, updatedAt: row.updated_at, locales: toLocales(row.translations) }));
}

export async function getAdjacentNews(post: Pick<NewsPost, "id" | "date" | "locale">) {
  const src = source(post.locale);
  const database = await db();
  const select = `SELECT ${listColumns(src.title)} FROM ${src.from} WHERE p.status = 'published' AND`;
  const [prev, next] = await Promise.all([
    database
      .prepare(
        `${select} (p.published_at < ? OR (p.published_at = ? AND p.id < ?)) ORDER BY p.published_at DESC, p.id DESC LIMIT 1`,
      )
      .bind(...src.params, post.date, post.date, post.id)
      .first<PostRow>(),
    database
      .prepare(
        `${select} (p.published_at > ? OR (p.published_at = ? AND p.id > ?)) ORDER BY p.published_at ASC, p.id ASC LIMIT 1`,
      )
      .bind(...src.params, post.date, post.date, post.id)
      .first<PostRow>(),
  ]);
  return { prev: prev ? toListItem(prev) : undefined, next: next ? toListItem(next) : undefined };
}

export async function getLatestNews(
  locale: Locale,
  count: number,
  excludeIds: readonly number[] = [],
): Promise<NewsListItem[]> {
  const src = source(locale);
  const ids = excludeIds.filter((id) => id > 0);
  const exclude = ids.length ? `AND p.id NOT IN (${ids.map(() => "?").join(", ")})` : "";
  const { results } = await (await db())
    .prepare(
      `SELECT ${listColumns(src.title)} FROM ${src.from} WHERE p.status = 'published' ${exclude} ORDER BY p.published_at DESC, p.id DESC LIMIT ?`,
    )
    .bind(...src.params, ...ids, count)
    .all<PostRow>();
  return results.map(toListItem);
}

/** 조회수 +1 (게시 상태 글만). 누적(posts.views)과 날짜별(post_views_daily)을 함께 올립니다. 언어와 상관없이 합산합니다. */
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
