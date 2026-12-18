"use server";

/**
 * 문의 접수 서버 액션 — ContactForm의 useActionState에서 호출합니다.
 * 입력값 검사(lib/inquiry.ts) → D1 inquiries 테이블에 저장 → 결과 상태를 돌려줍니다.
 *
 * - 언어: 서버 액션에서는 주소의 언어를 읽을 수 없어(next/root-params 제한) 폼의 숨은 칸 'locale'로 받습니다.
 *   오류 문구를 그 언어로 돌려주고, 접수 언어를 함께 저장합니다(관리자 문의 관리에 표시).
 *
 * - 스팸 방지: 사람에게 보이지 않는 'website' 칸에 값이 있으면 저장하지 않고 성공처럼 응답합니다(봇이 알아채지 못하게).
 * - 실패 시 입력값(values)을 돌려줘 폼이 비워지지 않게 합니다(React는 액션이 끝나면 폼을 기본값으로 되돌립니다).
 * - TODO: 접수 알림 메일, 반복 접수 제한(rate limit)이 필요하면 여기에 추가합니다.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { DEFAULT_LOCALE, isLocale } from "@/constants/locales";
import { validateInquiry, type InquiryField } from "@/lib/inquiry";
import { MESSAGES } from "@/messages";

export type InquiryFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** 칸과 상관없는 오류(저장 실패 등) */
      message?: string;
      fieldErrors: Partial<Record<InquiryField, string>>;
      values: Partial<Record<InquiryField, string>>;
    };

export async function submitInquiry(_prev: InquiryFormState, formData: FormData): Promise<InquiryFormState> {
  if (String(formData.get("website") ?? "") !== "") return { status: "success" };

  const values = Object.fromEntries(
    (["type", "company", "name", "phone", "email", "title", "message", "agree"] as const).map((key) => [
      key,
      String(formData.get(key) ?? ""),
    ]),
  );

  const rawLocale = formData.get("locale");
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const t = MESSAGES[locale].contact.form.errors;

  const result = validateInquiry(formData, t);
  if (!result.ok) return { status: "error", fieldErrors: result.fieldErrors, values };

  const { type, company, name, phone, email, title, message } = result.data;
  try {
    const { env } = await getCloudflareContext({ async: true });
    await env.DB.prepare(
      "INSERT INTO inquiries (type, company, name, phone, email, title, message, locale) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
      .bind(type, company, name, phone, email, title, message, locale)
      .run();
  } catch (error) {
    console.error("[inquiry] 저장 실패", error);
    return {
      status: "error",
      message: t.saveFailed,
      fieldErrors: {},
      values,
    };
  }

  return { status: "success" };
}
