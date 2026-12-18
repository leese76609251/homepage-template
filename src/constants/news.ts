/**
 * 뉴스(게시물) 공통 상수·타입 — 사용자 뉴스 화면과 관리자 게시물 관리가 함께 씁니다.
 * 게시물 데이터는 D1 posts 테이블에 있고, 읽는 함수는 lib/news.ts(공개용)에 있습니다.
 *
 * - 예시 게시물: 한국어 24건 seeds/posts.sql, 영어 8건 seeds/posts.en.sql (이미지 public/images/news/{id}.webp, 출처는 seed 파일 머리말)
 * - 게시물 하나에 언어별 버전을 함께 씁니다(한국어 필수, 영어 선택). 영어 버전이 없는 글은 영어 뉴스에 나오지 않습니다.
 * - 뉴스 상단 이미지 sub-visual-papers.webp: https://unsplash.com/photos/HeNrEdA4Zp4
 */
import type { RichTextDoc } from "@/lib/rich-text";
import type { Locale } from "./locales";

/**
 * 분류. id는 D1 posts.category 저장값이라 바꾸지 않습니다. 화면 문구(label)만 언어별로 고칩니다.
 * 관리자 화면은 한국어(label.ko)를 씁니다. 영어 이름은 모바일 뉴스 탭(4칸)에 들어가도록 짧게 둡니다.
 */
export const NEWS_CATEGORIES = [
  { id: "notice", label: { ko: "공지사항", en: "Notices" } },
  { id: "press", label: { ko: "보도자료", en: "Press" } },
  { id: "story", label: { ko: "LEESE STORY", en: "LEESE STORY" } },
] as const satisfies readonly { id: string; label: Record<Locale, string> }[];

export type NewsCategoryId = (typeof NEWS_CATEGORIES)[number]["id"];

/** 게시 상태. published = 홈페이지 노출, draft = 임시저장(비노출) */
export const NEWS_STATUSES = [
  { id: "published", label: "게시", tone: "subtle" },
  { id: "draft", label: "임시저장", tone: "neutral" },
] as const;

export type NewsStatusId = (typeof NEWS_STATUSES)[number]["id"];

export interface NewsAttachment {
  /** 화면에 보이는 파일 이름이자 내려받을 때 저장되는 이름 */
  name: string;
  href: string;
  /** PDF, HWP … (파일 이름의 확장자) */
  format: string;
  /** 33.4KB 처럼 읽기 쉬운 크기 */
  size: string;
}

/** 목록 카드에 필요한 값 */
export interface NewsListItem {
  id: number;
  category: NewsCategoryId;
  title: string;
  /** 게시일 YYYY-MM-DD */
  date: string;
  /** 썸네일 겸 상세 대표 이미지. 없으면 null */
  image: string | null;
}

/** 상세 화면에 필요한 값 */
export interface NewsPost extends NewsListItem {
  /** 지금 보여 주는 버전의 언어 */
  locale: Locale;
  /** 버전이 있는 언어 (기본 언어가 항상 처음). 언어별 주소(hreflang)에 씁니다. */
  locales: Locale[];
  views: number;
  /** Tiptap 문서. 본문이 없으면 null */
  body: RichTextDoc | null;
  attachments: NewsAttachment[];
}

export function getCategoryLabel(id: string, locale: Locale = "ko") {
  return NEWS_CATEGORIES.find((c) => c.id === id)?.label[locale] ?? id;
}

export function isNewsCategory(value: unknown): value is NewsCategoryId {
  return NEWS_CATEGORIES.some((c) => c.id === value);
}

export function isNewsStatus(value: unknown): value is NewsStatusId {
  return NEWS_STATUSES.some((s) => s.id === value);
}

const EN_DATE = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/** 2026-12-08 → 2026.12.08 (한국어·관리자) · Dec 8, 2026 (영어) */
export const formatNewsDate = (iso: string, locale: Locale = "ko") =>
  locale === "en" ? EN_DATE.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`)) : iso.slice(0, 10).replaceAll("-", ".");
