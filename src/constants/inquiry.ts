/**
 * 문의 유형 — 문의하기 폼의 선택 항목이자 관리자 문의 관리의 분류입니다.
 * id는 저장값이라 바꾸지 않습니다. 화면 문구(label)만 언어별로 자유롭게 고칩니다.
 */
import type { Locale } from "./locales";

export const INQUIRY_TYPES = [
  { id: "project", label: { ko: "프로젝트 상담", en: "Project consultation" } },
  { id: "quote", label: { ko: "견적 요청", en: "Request for quotation" } },
  { id: "partnership", label: { ko: "제휴·협력 제안", en: "Partnership proposal" } },
  { id: "recruit", label: { ko: "채용 문의", en: "Careers" } },
  { id: "etc", label: { ko: "기타", en: "Other" } },
] as const satisfies readonly { id: string; label: Record<Locale, string> }[];

export type InquiryTypeId = (typeof INQUIRY_TYPES)[number]["id"];

/**
 * 문의 처리 상태 — 관리자 문의 관리의 탭·배지. id는 D1 inquiries.status 저장값이라 바꾸지 않습니다.
 * tone: StatusBadge 색 (accent=주의, subtle=진행 중, neutral=끝남)
 */
export const INQUIRY_STATUSES = [
  { id: "new", label: "미확인", tone: "accent" },
  { id: "in_progress", label: "처리중", tone: "subtle" },
  { id: "done", label: "답변완료", tone: "neutral" },
] as const;

export type InquiryStatusId = (typeof INQUIRY_STATUSES)[number]["id"];

export function isInquiryStatus(value: unknown): value is InquiryStatusId {
  return INQUIRY_STATUSES.some((s) => s.id === value);
}

/** 저장값 → 상태 정보. 알 수 없는 값은 미확인으로 봅니다. */
export function getInquiryStatus(id: string) {
  return INQUIRY_STATUSES.find((s) => s.id === id) ?? INQUIRY_STATUSES[0];
}

/** 저장값 → 문의 유형 이름(관리자 화면용, 한국어). 목록에서 사라진 유형은 저장값을 그대로 보여 줍니다. */
export function getInquiryTypeLabel(id: string): string {
  return INQUIRY_TYPES.find((t) => t.id === id)?.label.ko ?? id;
}

/**
 * 문의 담당자 — 문의 상세 '처리 관리'의 담당자 선택 목록. 이름 그대로 저장합니다.
 * 예시 값입니다. 적용 프로젝트의 실제 담당자로 바꿉니다(이름을 바꿔도 이미 저장된 문의의 담당자는 그대로 남습니다).
 */
export const INQUIRY_MANAGERS = ["김민준 매니저", "이수아 매니저", "박지훈 팀장"] as const;

/** 관리자 메모 최대 글자 수 */
export const INQUIRY_MEMO_MAX = 2000;
