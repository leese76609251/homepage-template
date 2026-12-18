/**
 * 문의 데이터 (서버 전용, 관리자만) — D1 inquiries 테이블 읽기·삭제
 *
 *   const counts = await getInquiryCounts();                          { all, new, in_progress, done }
 *   const list = await getInquiryList({ status: "new", query: "물류", page: 2 });
 *   const rows = await getInquiriesForExport({ status, query });     CSV용 전체 항목
 *   const detail = await getInquiryDetail(48);                        상세 + 처리 이력 (없으면 null)
 *   await updateInquiryManagement(48, { status, manager, memo });    바뀐 항목만 저장하고 이력 기록
 *
 * - 모든 함수가 맨 앞에서 requireAdmin()을 호출합니다. 화면과 상관없이 데이터 자체를 보호합니다.
 * - 목록(InquiryListItem)은 연락처를 가린 값만 내보냅니다. 전체 연락처는 상세·CSV에서만 씁니다.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getInquiryStatus, getInquiryTypeLabel, type InquiryStatusId } from "@/constants/inquiry";
import { DEFAULT_LOCALE, LOCALE_NAMES, isLocale } from "@/constants/locales";
import { formatKstDate } from "@/lib/date";
import { maskPhone } from "@/lib/inquiry";
import { requireAdmin } from "./session";

export const INQUIRY_PAGE_SIZE = 10;

/** D1 inquiries 한 행 */
export interface InquiryRecord {
  id: number;
  type: string;
  company: string | null;
  name: string;
  phone: string;
  email: string;
  title: string;
  message: string;
  status: string;
  created_at: string;
  manager: string | null;
  memo: string | null;
  /** 접수한 화면의 언어 (ko · en) */
  locale: string;
}

/** 접수 언어 이름 (한국어 · 영어). 알 수 없는 값은 한국어로 봅니다. */
export const getInquiryLocaleName = (locale: string) => LOCALE_NAMES[isLocale(locale) ? locale : DEFAULT_LOCALE];

/** 처리 이력 한 줄 */
export interface InquiryEvent {
  id: number;
  message: string;
  created_at: string;
}

/** 목록 화면에 넘기는 값 (연락처 가림) */
export interface InquiryListItem {
  id: number;
  localeName: string;
  typeLabel: string;
  company: string;
  name: string;
  phone: string;
  title: string;
  date: string;
  status: InquiryStatusId;
}

export interface InquiryFilter {
  status?: InquiryStatusId;
  /** 회사명·담당자·제목 검색어 */
  query?: string;
}

async function db() {
  return (await getCloudflareContext({ async: true })).env.DB;
}

/** 필터 → WHERE 절과 값 */
function buildWhere({ status, query }: InquiryFilter): { sql: string; params: string[] } {
  const conditions: string[] = [];
  const params: string[] = [];
  if (status) {
    conditions.push("status = ?");
    params.push(status);
  }
  if (query) {
    // 검색어 속 %, _ 는 글자 그대로 찾습니다.
    const like = `%${query.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
    conditions.push("(company LIKE ? ESCAPE '\\' OR name LIKE ? ESCAPE '\\' OR title LIKE ? ESCAPE '\\')");
    params.push(like, like, like);
  }
  return { sql: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "", params };
}

export async function getInquiryCounts(): Promise<Record<"all" | InquiryStatusId, number>> {
  await requireAdmin();
  const { results } = await (await db())
    .prepare("SELECT status, COUNT(*) AS n FROM inquiries GROUP BY status")
    .all<{ status: string; n: number }>();

  const counts = { all: 0, new: 0, in_progress: 0, done: 0 };
  for (const { status, n } of results) {
    counts.all += n;
    counts[getInquiryStatus(status).id] += n;
  }
  return counts;
}

/** 미확인 건수 (사이드바 배지) */
export async function getNewInquiryCount(): Promise<number> {
  await requireAdmin();
  const row = await (await db())
    .prepare("SELECT COUNT(*) AS n FROM inquiries WHERE status = 'new'")
    .first<{ n: number }>();
  return row?.n ?? 0;
}

export async function getInquiryList(filter: InquiryFilter & { page: number }) {
  await requireAdmin();
  const { sql, params } = buildWhere(filter);
  const database = await db();

  const total = (await database.prepare(`SELECT COUNT(*) AS n FROM inquiries ${sql}`).bind(...params).first<{ n: number }>())
    ?.n ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / INQUIRY_PAGE_SIZE));
  const page = Math.min(Math.max(1, filter.page), totalPages);

  const { results } = await database
    .prepare(`SELECT * FROM inquiries ${sql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`)
    .bind(...params, INQUIRY_PAGE_SIZE, (page - 1) * INQUIRY_PAGE_SIZE)
    .all<InquiryRecord>();

  const items: InquiryListItem[] = results.map((row) => ({
    id: row.id,
    localeName: getInquiryLocaleName(row.locale),
    typeLabel: getInquiryTypeLabel(row.type),
    company: row.company ?? "-",
    name: row.name,
    phone: maskPhone(row.phone),
    title: row.title,
    date: formatKstDate(row.created_at),
    status: getInquiryStatus(row.status).id,
  }));

  return { items, total, page, totalPages };
}

export async function getInquiriesForExport(filter: InquiryFilter): Promise<InquiryRecord[]> {
  await requireAdmin();
  const { sql, params } = buildWhere(filter);
  const { results } = await (await db())
    .prepare(`SELECT * FROM inquiries ${sql} ORDER BY created_at DESC, id DESC`)
    .bind(...params)
    .all<InquiryRecord>();
  return results;
}

/** 여러 건 삭제(처리 이력 포함). 지운 문의 건수를 돌려줍니다. */
export async function deleteInquiryRows(ids: number[]): Promise<number> {
  await requireAdmin();
  if (ids.length === 0) return 0;
  const database = await db();
  const placeholders = ids.map(() => "?").join(", ");
  const [, result] = await database.batch([
    database.prepare(`DELETE FROM inquiry_events WHERE inquiry_id IN (${placeholders})`).bind(...ids),
    database.prepare(`DELETE FROM inquiries WHERE id IN (${placeholders})`).bind(...ids),
  ]);
  return result.meta.changes ?? 0;
}

export async function getInquiryDetail(id: number): Promise<{ inquiry: InquiryRecord; events: InquiryEvent[] } | null> {
  await requireAdmin();
  const database = await db();
  const inquiry = await database.prepare("SELECT * FROM inquiries WHERE id = ?").bind(id).first<InquiryRecord>();
  if (!inquiry) return null;
  const { results } = await database
    .prepare("SELECT id, message, created_at FROM inquiry_events WHERE inquiry_id = ? ORDER BY created_at DESC, id DESC")
    .bind(id)
    .all<InquiryEvent>();
  return { inquiry, events: results };
}

export interface InquiryManagementInput {
  status: InquiryStatusId;
  manager: string | null;
  memo: string | null;
}

/**
 * 처리 관리 저장. 바뀐 항목만 저장하고, 항목마다 처리 이력 한 줄을 남깁니다.
 * 돌려주는 값: 기록한 이력 문구들 (빈 배열이면 바뀐 것이 없음). 문의가 없으면 null.
 */
export async function updateInquiryManagement(id: number, input: InquiryManagementInput): Promise<string[] | null> {
  await requireAdmin();
  const database = await db();
  const current = await database
    .prepare("SELECT status, manager, memo FROM inquiries WHERE id = ?")
    .bind(id)
    .first<Pick<InquiryRecord, "status" | "manager" | "memo">>();
  if (!current) return null;

  const events: string[] = [];
  const before = getInquiryStatus(current.status);
  if (before.id !== input.status) events.push(`상태 변경: ${before.label} → ${getInquiryStatus(input.status).label}`);
  if ((current.manager ?? null) !== input.manager)
    events.push(input.manager ? `담당자 지정: ${input.manager}` : "담당자 지정 해제");
  if ((current.memo ?? null) !== input.memo) events.push(input.memo ? "관리자 메모 수정" : "관리자 메모 삭제");
  if (events.length === 0) return [];

  await database.batch([
    database
      .prepare("UPDATE inquiries SET status = ?, manager = ?, memo = ? WHERE id = ?")
      .bind(input.status, input.manager, input.memo, id),
    ...events.map((message) =>
      database.prepare("INSERT INTO inquiry_events (inquiry_id, message) VALUES (?, ?)").bind(id, message),
    ),
  ]);
  return events;
}
