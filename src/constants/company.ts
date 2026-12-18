/**
 * 회사 기본 정보 (Footer·회사소개 '회사 개요'·문의하기 페이지 등에서 공통 사용)
 *   COMPANY[locale].name       화면 언어에 맞는 값
 *   COMPANY.ko.copyright       관리자처럼 한국어만 쓰는 화면
 * Figma Footer의 Company Info는 예시 값입니다. 실제 정보로 이 파일만 교체합니다.
 */
import type { Locale } from "./locales";

/** 언어와 상관없이 같은 값 */
const SHARED = {
  nameEn: "LEESE Corp.",
  businessNumber: "000-00-00000",
  email: "contact@leese.co.kr",
  copyright: "LEESE Corp.",
};

const ko = {
  ...SHARED,
  name: "(주)리스",
  ceo: "홍길동",
  foundedAt: "1984년 9월 17일",
  employees: "1,250명 (2026년 12월 기준)",
  businessAreas: "소재 솔루션, 에너지, 스마트 물류, 엔지니어링",
  address: "서울특별시 강남구 테헤란로 000, 00층",
  tel: "02-000-0000",
  fax: "02-000-0001",
  /** 문의 응대 시간 (문의하기 페이지) */
  businessHours: "평일 09:00 - 18:00",
};

export type Company = typeof ko;

const en: Company = {
  ...SHARED,
  name: "LEESE Corp.",
  ceo: "Gildong Hong",
  foundedAt: "September 17, 1984",
  employees: "1,250 (as of December 2026)",
  businessAreas: "Material Solutions, Energy, Smart Logistics, Engineering",
  address: "00F, 000 Teheran-ro, Gangnam-gu, Seoul, Republic of Korea",
  tel: "+82-2-000-0000",
  fax: "+82-2-000-0001",
  businessHours: "Mon – Fri, 09:00 – 18:00 (KST)",
};

export const COMPANY: Record<Locale, Company> = { ko, en };
