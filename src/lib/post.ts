/**
 * 게시물 입력 검사 (서버 액션에서 사용)
 *
 *   const { data, fieldErrors } = validatePost(formData);
 *   if (fieldErrors) → 화면에 오류 표시
 *
 * - 제목·분류·게시일은 항상 필요합니다. 본문은 '게시'할 때만 필요합니다(임시저장은 비어 있어도 됨).
 * - 썸네일·첨부파일은 먼저 R2에 올린 뒤 주소만 받습니다. 실제로 있는 파일인지는 저장할 때 확인합니다(lib/admin/posts).
 * - 본문은 Tiptap 문서 JSON 문자열입니다. 형식이 맞는지와 크기만 확인합니다.
 *   화면에 그릴 때 허용한 노드·링크만 그리므로(lib/rich-text) 여기서 내용을 고치지 않습니다.
 */
import { isNewsCategory, isNewsStatus, type NewsCategoryId, type NewsStatusId } from "@/constants/news";
import { parseRichText, richTextToPlain } from "@/lib/rich-text";
import { MAX_ATTACHMENTS } from "@/lib/upload";

export const POST_LIMITS = {
  title: 200,
  /** 본문 JSON 최대 크기(바이트). 이미지는 주소만 들어가므로 글만으로는 넉넉합니다. */
  bodyBytes: 500_000,
} as const;

export type PostField = "category" | "title" | "body" | "publishedAt" | "thumbnail" | "attachments";

export interface PostInput {
  category: NewsCategoryId;
  title: string;
  /** Tiptap JSON 문자열. 비어 있으면 null */
  body: string | null;
  status: NewsStatusId;
  pinned: boolean;
  /** YYYY-MM-DD */
  publishedAt: string;
  /** 썸네일 주소. 없으면 null */
  thumbnail: string | null;
  /** 첨부파일 주소 (화면 순서대로) */
  attachments: string[];
}

/** 사이트 안 주소(/…)만 허용 */
const isLocalPath = (value: unknown): value is string => typeof value === "string" && /^\/(?!\/)[^\s"'<>\\]+$/.test(value);

function parseAttachments(json: string): string[] | null {
  if (!json) return [];
  try {
    const value: unknown = JSON.parse(json);
    return Array.isArray(value) && value.every(isLocalPath) ? [...new Set(value)] : null;
  } catch {
    return null;
  }
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function validatePost(formData: FormData): {
  data?: PostInput;
  fieldErrors?: Partial<Record<PostField, string>>;
} {
  const category = String(formData.get("category") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const rawBody = String(formData.get("body") ?? "");
  // 누른 버튼(임시저장·게시하기)의 값. 엔터로 제출하는 등 값이 없으면 임시저장으로 봅니다.
  const rawStatus = formData.get("status");
  const status: NewsStatusId = isNewsStatus(rawStatus) ? rawStatus : "draft";
  const publishedAt = String(formData.get("publishedAt") ?? "");
  const thumbnail = String(formData.get("thumbnail") ?? "");
  const attachments = parseAttachments(String(formData.get("attachments") ?? ""));
  const errors: Partial<Record<PostField, string>> = {};

  if (!isNewsCategory(category)) errors.category = "분류를 선택해 주세요.";
  if (!title) errors.title = "제목을 입력해 주세요.";
  else if (title.length > POST_LIMITS.title) errors.title = `제목은 ${POST_LIMITS.title}자 이내로 입력해 주세요.`;
  if (!isValidDate(publishedAt)) errors.publishedAt = "게시일을 선택해 주세요.";

  // 본문: 글자나 이미지가 하나도 없으면 '빈 본문'으로 봅니다.
  const doc = parseRichText(rawBody);
  const hasContent = !!doc && (richTextToPlain(doc).length > 0 || rawBody.includes('"type":"image"'));
  if (rawBody && !doc) errors.body = "본문 형식이 올바르지 않습니다. 새로고침 후 다시 시도해 주세요.";
  else if (new TextEncoder().encode(rawBody).length > POST_LIMITS.bodyBytes)
    errors.body = "본문이 너무 깁니다. 내용을 나눠 작성해 주세요.";
  else if (status === "published" && !hasContent) errors.body = "게시하려면 본문을 입력해 주세요.";

  if (thumbnail && !isLocalPath(thumbnail)) errors.thumbnail = "썸네일 이미지를 다시 올려 주세요.";
  if (!attachments) errors.attachments = "첨부파일을 다시 올려 주세요.";
  else if (attachments.length > MAX_ATTACHMENTS) errors.attachments = `첨부파일은 ${MAX_ATTACHMENTS}개까지 넣을 수 있습니다.`;

  if (Object.keys(errors).length > 0) return { fieldErrors: errors };

  return {
    data: {
      category: category as NewsCategoryId,
      title,
      body: hasContent ? rawBody : null,
      status,
      pinned: formData.get("pinned") === "1",
      publishedAt,
      thumbnail: thumbnail || null,
      attachments: attachments ?? [],
    },
  };
}
