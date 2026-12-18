"use client";

/**
 * 지금 언어를 유지하는 링크 — 사용자 화면에서는 next/link 대신 씁니다. 사용법은 next/link와 같습니다.
 *
 *   <LocaleLink href={USER_ROUTES.about}>회사소개</LocaleLink>     한국어 화면 → /about · 영어 화면 → /en/about
 *
 * 외부 주소·#앵커·관리자·파일 주소는 그대로 둡니다(constants/locales의 localePath).
 */
import Link from "next/link";
import type { ComponentProps } from "react";
import { localePath } from "@/constants/locales";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function LocaleLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link href={localePath(useLocale(), href)} {...rest} />;
}
