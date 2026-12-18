/**
 * 페이지 정보 (서버 전용) — 제목·설명·대표 주소·언어별 주소(hreflang)·공유 미리보기(Open Graph·X 카드)를 한 번에 만듭니다.
 *
 *   export const generateMetadata = async () =>
 *     pageMetadata({ path: USER_ROUTES.about, title: t.nav.about, description: t.about.description });
 *
 *   pageMetadata({ path: USER_ROUTES.newsDetail(3), title, description, locales: post.locales,
 *                  image: post.image, publishedTime: post.date })      뉴스 상세: 버전이 있는 언어만, 글 썸네일
 *
 * - 제목: 브라우저 탭은 "회사소개 | LEESE"(레이아웃의 template), 공유 카드도 같은 문구입니다. title이 없으면 "LEESE"(메인).
 * - 대표 주소: 지금 언어의 주소, ?page=2 같은 주소 조건은 붙이지 않습니다(목록·탭은 첫 화면이 대표).
 * - 언어별 주소: 버전이 있는 언어끼리 연결하고, 해당 언어가 없는 사람에게는 기본 언어 주소(x-default)를 보입니다.
 *   버전이 한 언어뿐이면 넣지 않습니다. 사이트맵(app/sitemap.ts)도 같은 규칙(localeLanguages)을 씁니다.
 * - 공유 이미지: image가 없으면 대표 공유 이미지(SHARE_IMAGE, Figma '공유 이미지 (Open Graph)')를 씁니다.
 * - 상대 주소는 루트 레이아웃의 metadataBase(constants/site의 SITE_URL)로 전체 주소가 됩니다.
 * - Next.js는 페이지의 openGraph가 레이아웃의 openGraph를 통째로 바꾸므로, 공유 정보는 페이지마다 이 함수로 모두 넣습니다.
 */
import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, OG_LOCALES, localePath, type Locale } from "@/constants/locales";
import { SHARE_IMAGE, SITE_NAME } from "@/constants/site";
import { getLocale } from "./server";

/** 언어별 주소 { ko, en, x-default }. 버전이 한 언어뿐이면 undefined */
export function localeLanguages(path: string, available: readonly Locale[] = LOCALES, toUrl = (href: string) => href) {
  if (available.length < 2) return undefined;
  const languages: Record<string, string> = {};
  for (const locale of available) languages[locale] = toUrl(localePath(locale, path));
  if (available.includes(DEFAULT_LOCALE)) languages["x-default"] = toUrl(localePath(DEFAULT_LOCALE, path));
  return languages;
}

interface PageMetadataOptions {
  /** 언어를 붙이지 않은 주소 (USER_ROUTES.about 등) */
  path: string;
  /** 페이지 제목. 없으면 사이트 이름만 (메인) */
  title?: string;
  /** 검색 결과·공유 카드 설명 (줄바꿈은 공백으로 바꿉니다) */
  description: string;
  /** 버전이 있는 언어 (기본: 모든 언어) */
  locales?: readonly Locale[];
  /** 공유 이미지 주소. 없으면 대표 공유 이미지 */
  image?: string | null;
  /** 있으면 기사(article)로 알립니다. YYYY-MM-DD */
  publishedTime?: string;
}

export async function pageMetadata({
  path,
  title,
  description: rawDescription,
  locales = LOCALES,
  image,
  publishedTime,
}: PageMetadataOptions): Promise<Metadata> {
  const locale = await getLocale();
  const canonical = localePath(locale, path);
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const description = rawDescription.replace(/\s*\n\s*/g, " ");
  const images = image ? [{ url: image }] : [SHARE_IMAGE];

  return {
    ...(title && { title }),
    description,
    alternates: { canonical, languages: localeLanguages(path, locales) },
    openGraph: {
      siteName: SITE_NAME,
      locale: OG_LOCALES[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      url: canonical,
      title: fullTitle,
      description,
      images,
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
