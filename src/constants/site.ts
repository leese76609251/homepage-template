/**
 * 사이트 정식 주소 — 대표 주소(canonical)·언어별 주소(hreflang)·사이트맵·robots.txt·공유 이미지 주소에 씁니다.
 *
 *   absoluteUrl("/en/about")    "https://사이트주소/en/about"
 *
 * - 회사 도메인을 연결하면 SITE_URL만 바꾸세요(끝에 / 없이). 다른 주소(workers.dev 등)로 접속해도
 *   검색엔진에는 이 주소를 정식 주소로 알립니다.
 * - 페이지 정보의 상대 주소("/about")는 루트 레이아웃의 metadataBase(이 주소)를 앞에 붙여 전체 주소가 됩니다.
 * - 페이지 정보는 lib/i18n/metadata의 pageMetadata로 만듭니다.
 */
export const SITE_URL = "https://leese-homepage-template.leese76609251.workers.dev";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

/** 사이트 이름 — 탭 제목("회사소개 | LEESE")·공유 카드에 씁니다. */
export const SITE_NAME = "LEESE";

/**
 * 대표 공유 이미지 — 글 썸네일이 없는 페이지의 공유 미리보기(카카오톡·페이스북 등)에 씁니다.
 * Figma '공유 이미지 (Open Graph)' 프레임(메인 히어로 사진 + 로고, 글자 없음 → 모든 언어 공용)을 내보낸 파일입니다.
 * 바꿀 때는 같은 크기(1200×630)로 public/images/og.jpg를 덮어쓰세요.
 */
export const SHARE_IMAGE = { url: "/images/og.jpg", width: 1200, height: 630, alt: SITE_NAME } as const;
