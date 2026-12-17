/**
 * 뉴스(게시물) 공통 상수·타입 — 사용자 뉴스 화면과 관리자 게시물 관리가 함께 씁니다.
 * 게시물 데이터는 D1 posts 테이블에 있고, 읽는 함수는 lib/news.ts(공개용)에 있습니다.
 *
 * - 예시 게시물 24건: seeds/posts.sql (이미지 public/images/news/{id}.webp, 출처는 seed 파일 머리말)
 * - 뉴스 상단 이미지 sub-visual-papers.webp: https://unsplash.com/photos/HeNrEdA4Zp4
 */
import type { RichTextDoc } from "@/lib/rich-text";

/** 분류. id는 D1 posts.category 저장값이라 바꾸지 않습니다. 화면 문구(label)만 고칩니다. */
export const NEWS_CATEGORIES = [
  { id: "notice", label: "공지사항" },
  { id: "press", label: "보도자료" },
  { id: "story", label: "LEESE STORY" },
] as const;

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
  views: number;
  /** Tiptap 문서. 본문이 없으면 null */
  body: RichTextDoc | null;
  attachments: NewsAttachment[];
}

export function getCategoryLabel(id: string) {
  return NEWS_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function isNewsCategory(value: unknown): value is NewsCategoryId {
  return NEWS_CATEGORIES.some((c) => c.id === value);
}

export function isNewsStatus(value: unknown): value is NewsStatusId {
  return NEWS_STATUSES.some((s) => s.id === value);
}

/** 2026-12-08 → 2026.12.08 */
export const formatNewsDate = (iso: string) => iso.slice(0, 10).replaceAll("-", ".");
