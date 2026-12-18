"use client";

/**
 * 브라우저에서 동작하는 컴포넌트에 지금 언어를 알려 줍니다. 사용자 레이아웃에서 한 번 감쌉니다.
 *   const locale = useLocale();     Provider 밖(관리자)에서는 기본 언어
 */
import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/constants/locales";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export const useLocale = () => useContext(LocaleContext);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}
