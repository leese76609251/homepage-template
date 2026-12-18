/**
 * 뉴스 목록·상세 화면 문구. 분류 이름은 관리자와 함께 쓰므로 constants/news.ts에 있고, 게시물은 관리자 페이지에서 언어별로 씁니다.
 * {n}·{query}·{title}은 실제 값으로 바뀝니다.
 */
export const news = {
  description: "공지사항과 보도자료, LEESE의 이야기를 전해드립니다.",
  /** 공유 미리보기 설명 (본문이 없는 게시물) */
  metaDescription: "LEESE 뉴스 · {title}",
  board: {
    tabsLabel: "뉴스 분류",
    all: "전체",
    listTitle: "{label} 목록",
    /** 건수. {n}은 굵게 표시됩니다. */
    total: "전체 {n}건",
    searchTotal: "검색 결과 {n}건",
    searchLabel: "뉴스 검색어",
    searchPlaceholder: "검색어를 입력하세요",
    searchButton: "검색",
    empty: "등록된 게시물이 없습니다.",
    noResults: "‘{query}’에 대한 검색 결과가 없습니다.",
  },
  pagination: {
    label: "페이지",
    prev: "이전 페이지",
    next: "다음 페이지",
    page: "페이지 ",
  },
  article: {
    views: "조회 {n}",
    /** 본문이 없는 예시 게시물 안내 */
    placeholder: "이 게시물은 화면 구성을 확인하기 위한 예시 데이터입니다.\n관리자 페이지에서 본문을 작성하면 이 자리에 표시됩니다.",
    attachments: "첨부파일",
    postNav: "이전글 다음글",
    prev: "이전글",
    next: "다음글",
    noPrev: "이전글이 없습니다.",
    noNext: "다음글이 없습니다.",
    backToList: "목록으로",
  },
  related: {
    title: "다른 소식",
  },
} as const;
