/** 여러 페이지에서 쓰는 문구 */
export const common = {
  meta: {
    /** 페이지 설명이 따로 없을 때 쓰는 기본 설명 */
    description: "산업 전반을 아우르는 LEESE의 통합 솔루션",
  },
  /** 메뉴 이름. 페이지 제목(브라우저 탭·상단 비주얼)에도 씁니다. */
  nav: {
    about: "회사소개",
    services: "서비스소개",
    esg: "ESG",
    news: "뉴스",
    contact: "문의하기",
  },
  common: {
    skipToContent: "본문 바로가기",
    homeLabel: "LEESE 홈",
    breadcrumb: "현재 위치",
    download: "다운로드",
  },
  header: {
    mainMenu: "주 메뉴",
    mobileMenu: "모바일 메뉴",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    language: "언어 선택",
  },
  footer: {
    menu: "푸터 메뉴",
    ceo: "대표이사",
    businessNumber: "사업자등록번호",
    privacy: "개인정보처리방침",
    terms: "이용약관",
  },
  /** 없는 페이지(404) — Figma '404' */
  notFound: {
    title: "페이지를 찾을 수 없습니다",
    description: "주소가 바뀌었거나 삭제된 페이지입니다.\n입력하신 주소를 다시 확인해 주세요.",
    home: "홈으로",
    contact: "문의하기",
  },
  /** 페이지 하단 문의 유도 배너 */
  contactBanner: {
    title: "성공적인 비즈니스를 위한 첫걸음\nLEESE와 함께 시작하세요",
    link: "프로젝트 문의하기",
    tagline: "성공적인 사업의 파트너",
  },
} as const;
