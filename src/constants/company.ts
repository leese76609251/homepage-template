/**
 * 회사 기본 정보 (Footer·회사소개 '회사 개요'·문의하기 페이지 등에서 공통 사용)
 * Figma Footer의 Company Info는 예시 값입니다. 실제 정보로 이 파일만 교체합니다.
 */
export const COMPANY = {
  name: "(주)리스",
  nameEn: "LEESE Corp.",
  ceo: "홍길동",
  foundedAt: "1984년 9월 17일",
  employees: "1,250명 (2026년 12월 기준)",
  businessAreas: "소재 솔루션, 에너지, 스마트 물류, 엔지니어링",
  businessNumber: "000-00-00000",
  address: "서울특별시 강남구 테헤란로 000, 00층",
  tel: "02-000-0000",
  fax: "02-000-0001",
  email: "contact@leese.co.kr",
  /** 문의 응대 시간 (문의하기 페이지) */
  businessHours: "평일 09:00 - 18:00",
  copyright: "LEESE Corp.",
} as const;
