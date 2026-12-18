/**
 * 문의 입력값 검사 — 서버 액션(문의 접수)에서 사용합니다. 브라우저 검사와 상관없이 서버에서 항상 다시 검사합니다.
 *
 *   const result = validateInquiry(formData);
 *   if (!result.ok) return { fieldErrors: result.fieldErrors };
 *   save(result.data);
 *
 * - 글자 수 제한은 폼의 maxLength와 같게 유지합니다(INQUIRY_LIMITS).
 * - 오류 문구는 그대로 화면에 표시됩니다. 문구는 messages의 contact.form.errors를 넘겨받습니다(이 파일은 폼에서도 불러오므로 문구 전체를 가져오지 않음).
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

/** 언어별 오류 문구 (messages/{ko,en}/contact.ts form.errors) */
export type InquiryErrorText = Record<
  | "type" | "companyMax" | "name" | "nameMax" | "phone" | "phoneInvalid" | "email" | "emailInvalid"
  | "title" | "titleMax" | "message" | "messageMax" | "agree",
  string
>;

/** "{max}자 이내" → 실제 제한 글자 수 */
const withMax = (template: string, max: number) => template.replace("{max}", max.toLocaleString("en-US"));

export function validateInquiry(formData: FormData, t: InquiryErrorText): InquiryValidation {
  const errors: Partial<Record<InquiryField, string>> = {};
  const type = text(formData, "type");
  const company = text(formData, "company");
  const name = text(formData, "name");
  const phone = text(formData, "phone");
  const email = text(formData, "email");
  const title = text(formData, "title");
  const message = text(formData, "message");
  const phoneDigits = phone.replace(/\D/g, "").length;

  if (!INQUIRY_TYPES.some((t) => t.id === type)) errors.type = t.type;
  if (company.length > INQUIRY_LIMITS.company)
    errors.company = withMax(t.companyMax, INQUIRY_LIMITS.company);

  if (!name) errors.name = t.name;
  else if (name.length > INQUIRY_LIMITS.name) errors.name = withMax(t.nameMax, INQUIRY_LIMITS.name);

  if (!phone) errors.phone = t.phone;
  else if (!PHONE_PATTERN.test(phone) || phoneDigits < 8 || phoneDigits > 15 || phone.length > INQUIRY_LIMITS.phone)
    errors.phone = t.phoneInvalid;

  if (!email) errors.email = t.email;
  else if (!EMAIL_PATTERN.test(email) || email.length > INQUIRY_LIMITS.email)
    errors.email = t.emailInvalid;

  if (!title) errors.title = t.title;
  else if (title.length > INQUIRY_LIMITS.title) errors.title = withMax(t.titleMax, INQUIRY_LIMITS.title);

  if (!message) errors.message = t.message;
  else if (message.length > INQUIRY_LIMITS.message) errors.message = withMax(t.messageMax, INQUIRY_LIMITS.message);

  if (formData.get("agree") !== "on") errors.agree = t.agree;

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
