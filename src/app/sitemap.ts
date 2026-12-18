import type { MetadataRoute } from "next";
import { LOCALES, localePath, type Locale } from "@/constants/locales";
import { USER_ROUTES } from "@/constants/routes";
import { absoluteUrl } from "@/constants/site";
import { localeLanguages } from "@/lib/i18n/metadata";
import { getNewsSitemapEntries } from "@/lib/news";

/**
 * /sitemap.xml — 검색엔진에 사이트의 모든 주소를 알려 줍니다.
 * - 고정 페이지(메인·회사소개·서비스소개·ESG·뉴스·문의하기)는 모든 언어 주소를, 뉴스 글은 '게시' 상태 글의 버전이 있는 언어 주소만 넣습니다.
 * - 주소마다 다른 언어 주소(hreflang)를 함께 적습니다(lib/i18n/metadata와 같은 규칙).
 * - 뉴스 글은 요청 때 D1에서 읽으므로 새 글이 바로 들어갑니다. 수정일(lastModified)은 마지막 저장 시각입니다.
 * - 새 사용자 페이지를 만들면 PAGES에 더하세요.
 */
const PAGES = [
  USER_ROUTES.home,
  USER_ROUTES.about,
  USER_ROUTES.services,
  USER_ROUTES.esg,
  USER_ROUTES.news,
  USER_ROUTES.contact,
];

function entries(path: string, locales: readonly Locale[], lastModified?: string): MetadataRoute.Sitemap {
  const languages = localeLanguages(path, locales, absoluteUrl);
  return locales.map((locale) => ({
    url: absoluteUrl(localePath(locale, path)),
    ...(lastModified && { lastModified }),
    ...(languages && { alternates: { languages } }),
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getNewsSitemapEntries();
  return [
    ...PAGES.flatMap((path) => entries(path, LOCALES)),
    ...posts.flatMap((post) => entries(USER_ROUTES.newsDetail(post.id), post.locales, post.updatedAt)),
  ];
}
