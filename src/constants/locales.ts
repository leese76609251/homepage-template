/**
 * 지원 언어와 언어별 주소 규칙 (next.config.ts·서버·브라우저 공용)
 *
 *   localePath("en", "/about")     → "/en/about"     localePath("ko", "/about") → "/about"
 *   stripLocale("/en/about")       → "/about"        언어 부분을 뺀 주소
 *
 * - 기본 언어(한국어)는 주소 앞에 아무것도 붙지 않습니다. 실제 파일은 src/app/(user)/[lang]이고 next.config.ts의 rewrites가 이어 줍니다.
 * - 화면의 링크에는 이 함수 대신 components/common/LocaleLink를 씁니다(지금 언어를 알아서 붙임).
 * - 언어를 추가할 때: LOCALES에 넣고 src/messages에 같은 이름의 문구 파일을 만듭니다.
 */
export const LOCALES = ["ko", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE = "ko" satisfies Locale;

export type DefaultLocale = typeof DEFAULT_LOCALE;

/** 기본 언어를 뺀 언어들. 게시물의 이 언어 버전은 쓰지 않아도 됩니다(post_translations). */
export const OTHER_LOCALES = LOCALES.filter((locale): locale is Exclude<Locale, DefaultLocale> => locale !== DEFAULT_LOCALE);

/** 공유 미리보기(Open Graph)의 언어 표기 */
export const OG_LOCALES: Record<Locale, string> = { ko: "ko_KR", en: "en_US" };

/** 언어 전환 버튼에 보이는 이름 */
export const LOCALE_LABELS: Record<Locale, string> = { ko: "KR", en: "EN" };

/** 관리자 화면에 보이는 언어 이름 (게시물 언어 탭·문의 접수 언어) */
export const LOCALE_NAMES: Record<Locale, string> = { ko: "한국어", en: "영어" };

/** 관리자 목록의 좁은 칸에 쓰는 한 글자 이름 (게시물 목록 '언어' 칸) */
export const LOCALE_SHORT_NAMES: Record<Locale, string> = { ko: "한", en: "영" };

/** 언어를 붙이지 않는 주소의 첫 단계 (관리자·API·파일) */
export const UNLOCALIZED_PATHS = ["admin", "api", "media", "files", "images", "_next"] as const;

export const isLocale = (value: unknown): value is Locale => LOCALES.some((locale) => locale === value);

/** 사이트 안 주소에 언어를 붙입니다. 외부 주소·#앵커·관리자·파일 주소는 그대로 돌려줍니다. */
export function localePath(locale: Locale, href: string): string {
  if (locale === DEFAULT_LOCALE || !href.startsWith("/") || href.startsWith("//")) return href;
  const first = href.split(/[/?#]/)[1];
  if (isLocale(first) || UNLOCALIZED_PATHS.some((path) => path === first)) return href;
  return `/${locale}${href.replace(/^\/(?=$|[?#])/, "")}`;
}

/** 주소에서 언어 부분을 뺍니다. 미리 그린 화면에서는 한국어도 /ko/…로 읽히므로 함께 뺍니다. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : pathname;
}
