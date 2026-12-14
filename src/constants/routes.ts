/**
 * 라우트 경로 상수. 링크·리다이렉트에서 문자열을 직접 쓰지 말고 여기서 가져옵니다.
 * 경로를 바꿀 때는 src/app 폴더 이름과 이 파일을 함께 수정합니다.
 */

export const USER_ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  esg: "/esg",
  news: "/news",
  newsDetail: (id: string | number) => `/news/${id}`,
  contact: "/contact",
} as const;

export const ADMIN_ROUTES = {
  root: "/admin",
  login: "/admin/login",
  posts: "/admin/posts",
  postNew: "/admin/posts/new",
  postEdit: (id: string | number) => `/admin/posts/${id}`,
  inquiries: "/admin/inquiries",
  inquiryDetail: (id: string | number) => `/admin/inquiries/${id}`,
} as const;

/** 사용자 GNB 메뉴 (Figma Header 기준). '문의하기'는 Header 우측 버튼으로 따로 둡니다. */
export const USER_NAV = [
  { label: "회사소개", href: USER_ROUTES.about },
  { label: "서비스소개", href: USER_ROUTES.services },
  { label: "ESG", href: USER_ROUTES.esg },
  { label: "뉴스", href: USER_ROUTES.news },
] as const;

/** 관리자 사이드바 메뉴 (Figma Admin Sidebar 기준) */
export const ADMIN_NAV = [
  { label: "게시물 관리", href: ADMIN_ROUTES.posts },
  { label: "문의 관리", href: ADMIN_ROUTES.inquiries },
] as const;
