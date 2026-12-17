/**
 * 문의 입력값 검사 — 서버 액션(문의 접수)에서 사용합니다. 브라우저 검사와 상관없이 서버에서 항상 다시 검사합니다.
 *
 *   const result = validateInquiry(formData);
 *   if (!result.ok) return { fieldErrors: result.fieldErrors };
 *   save(result.data);
 *
 * - 글자 수 제한은 폼의 maxLength와 같게 유지합니다(INQUIRY_LIMITS).
 * - 오류 문구는 그대로 화면에 표시됩니다.
 */
import { INQUIRY_TYPES, type InquiryTypeId } from "@/constants/inquiry";

export const INQUIRY_FIELDS = ["type", "company", "name", "phone", "email", "title", "message", "agree"] as const;
export type InquiryField = (typeof INQUIRY_FIELDS)[number];

export const INQUIRY_LIMITS = { company: 100, name: 50, phone: 20, email: 100, title: 100, message: 2000 } as const;

export interface InquiryInput {
  type: InquiryTypeId;
  company: string | null;
  name: string;
  phone: string;
  email: string;
  title: string;
  message: string;
}

export type InquiryValidation =
  | { ok: true; data: InquiryInput }
  | { ok: false; fieldErrors: Partial<Record<InquiryField, string>> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** 숫자·+·-·공백·괄호만, 숫자는 8~15자리 */
const PHONE_PATTERN = /^[\d+\-\s()]+$/;

const text = (formData: FormData, name: InquiryField) => String(formData.get(name) ?? "").trim();

export function validateInquiry(formData: FormData): InquiryValidation {
  const errors: Partial<Record<InquiryField, string>> = {};
  const type = text(formData, "type");
  const company = text(formData, "company");
  const name = text(formData, "name");
  const phone = text(formData, "phone");
  const email = text(formData, "email");
  const title = text(formData, "title");
  const message = text(formData, "message");
  const phoneDigits = phone.replace(/\D/g, "").length;

  if (!INQUIRY_TYPES.some((t) => t.id === type)) errors.type = "문의 유형을 선택해 주세요.";
  if (company.length > INQUIRY_LIMITS.company)
    errors.company = `회사명은 ${INQUIRY_LIMITS.company}자 이내로 입력해 주세요.`;

  if (!name) errors.name = "담당자명을 입력해 주세요.";
  else if (name.length > INQUIRY_LIMITS.name) errors.name = `담당자명은 ${INQUIRY_LIMITS.name}자 이내로 입력해 주세요.`;

  if (!phone) errors.phone = "연락처를 입력해 주세요.";
  else if (!PHONE_PATTERN.test(phone) || phoneDigits < 8 || phoneDigits > 15 || phone.length > INQUIRY_LIMITS.phone)
    errors.phone = "연락처를 정확히 입력해 주세요. (예: 010-1234-5678)";

  if (!email) errors.email = "이메일을 입력해 주세요.";
  else if (!EMAIL_PATTERN.test(email) || email.length > INQUIRY_LIMITS.email)
    errors.email = "이메일 주소를 정확히 입력해 주세요. (예: name@company.com)";

  if (!title) errors.title = "제목을 입력해 주세요.";
  else if (title.length > INQUIRY_LIMITS.title) errors.title = `제목은 ${INQUIRY_LIMITS.title}자 이내로 입력해 주세요.`;

  if (!message) errors.message = "문의 내용을 입력해 주세요.";
  else if (message.length > INQUIRY_LIMITS.message)
    errors.message = `문의 내용은 ${INQUIRY_LIMITS.message.toLocaleString("ko-KR")}자 이내로 입력해 주세요.`;

  if (formData.get("agree") !== "on") errors.agree = "개인정보 수집 및 이용에 동의해 주세요.";

  if (Object.keys(errors).length > 0) return { ok: false, fieldErrors: errors };
  return {
    ok: true,
    data: { type: type as InquiryTypeId, company: company || null, name, phone, email, title, message },
  };
}

/**
 * 연락처 가운데 가리기 (관리자 목록용. 상세에서만 전체를 보여 줍니다)
 *   010-2345-6789 → 010-****-6789,  01023456789 → 010****6789
 */
export function maskPhone(phone: string): string {
  const parts = phone.split("-");
  if (parts.length === 3) return `${parts[0]}-${"*".repeat(parts[1].length)}-${parts[2]}`;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8) return phone;
  return `${digits.slice(0, 3)}${"*".repeat(digits.length - 7)}${digits.slice(-4)}`;
}
