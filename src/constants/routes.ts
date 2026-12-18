/**
 * 라우트 경로 상수. 링크·리다이렉트에서 문자열을 직접 쓰지 말고 여기서 가져옵니다.
 * 경로를 바꿀 때는 src/app 폴더 이름과 이 파일을 함께 수정합니다.
 * 사용자 경로는 언어를 뺀 값입니다. 링크(LocaleLink·Button)가 지금 언어를 붙입니다(영어: /en/about).
 */

export const USER_ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  /** 서비스소개의 특정 분야 탭으로 열기 (id: constants/services.ts의 SERVICE_FIELDS) */
  serviceField: (id: string) => `/services?field=${id}`,
  esg: "/esg",
  news: "/news",
  newsDetail: (id: string | number) => `/news/${id}`,
  contact: "/contact",
  // TODO: 정책 페이지는 아직 없습니다. src/app/(user)/[lang]/(site)/privacy, terms 폴더를 만들어 연결합니다.
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const ADMIN_ROUTES = {
  root: "/admin",
  login: "/admin/login",
  posts: "/admin/posts",
  postNew: "/admin/posts/new",
  postEdit: (id: string | number) => `/admin/posts/${id}`,
  /** 파일 올리기 API (lib/admin/upload-client.ts) */
  uploads: "/admin/uploads",
  inquiries: "/admin/inquiries",
  inquiryDetail: (id: string | number) => `/admin/inquiries/${id}`,
} as const;

/** 사용자 GNB 메뉴 (Figma Header 기준). 이름은 messages의 nav[id]입니다. '문의하기'는 Header 우측 버튼으로 따로 둡니다. */
export const USER_NAV = [
  { id: "about", href: USER_ROUTES.about },
  { id: "services", href: USER_ROUTES.services },
  { id: "esg", href: USER_ROUTES.esg },
  { id: "news", href: USER_ROUTES.news },
] as const;

/** 관리자 사이드바 메뉴 (Figma Admin Sidebar 기준) */
export const ADMIN_NAV = [
  { label: "게시물 관리", href: ADMIN_ROUTES.posts, icon: "article" },
  { label: "문의 관리", href: ADMIN_ROUTES.inquiries, icon: "mail" },
] as const;
