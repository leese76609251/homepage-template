/**
 * 지금 언어와 문구 읽기 (서버 컴포넌트 전용)
 *
 *   const t = await getMessages();        t.nav.about → "회사소개" / "About"
 *   const locale = await getLocale();     "ko" | "en"
 *
 * - 사용자 화면(src/app/(user)/[lang]) 안의 서버 컴포넌트 어디서나 부를 수 있습니다. 언어를 props로 넘길 필요가 없습니다.
 * - 서버 액션과 route.ts에서는 쓸 수 없습니다(next/root-params 제한). 폼에 언어를 담아 보내고 MESSAGES[locale]로 읽습니다.
 * - 브라우저에서 동작하는 컴포넌트("use client")에는 필요한 문구만 props로 넘깁니다.
 */
import { lang } from "next/root-params";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/constants/locales";
import { MESSAGES } from "@/messages";

export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export async function getMessages() {
  return MESSAGES[await getLocale()];
}
