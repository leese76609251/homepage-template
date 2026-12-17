/**
 * 날짜 표시 — 저장은 UTC(ISO 8601), 화면은 한국 시각으로 보여 줍니다.
 *   formatKstDate("2026-12-15T06:14:28.882Z")     → "2026.12.15"
 *   formatKstDateTime("2026-12-15T06:14:28.882Z") → "2026.12.15 15:14"
 *   todayKst()                                     → "2026-12-15" (한국 날짜, 날짜 입력칸·날짜별 집계용)
 */
const parts = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function kst(iso: string) {
  const map = Object.fromEntries(parts.formatToParts(new Date(iso)).map((p) => [p.type, p.value]));
  return map as Record<"year" | "month" | "day" | "hour" | "minute", string>;
}

export function formatKstDate(iso: string): string {
  const d = kst(iso);
  return `${d.year}.${d.month}.${d.day}`;
}

export function formatKstDateTime(iso: string): string {
  const d = kst(iso);
  return `${d.year}.${d.month}.${d.day} ${d.hour}:${d.minute}`;
}

/** 오늘 한국 날짜 YYYY-MM-DD */
export function todayKst(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
}
