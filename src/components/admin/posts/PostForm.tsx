"use client";

/**
 * 게시물 작성·수정 — Figma '관리자 - 게시물 작성'
 * (Page Header: 취소·임시저장·게시하기 / Editor Card: 분류·제목·본문 / Side: 게시 설정·썸네일·첨부파일)
 *
 *   <PostForm post={null} />                     새 게시물
 *   <PostForm post={data} savedMessage="…" />    수정
 *
 * - 상태는 누른 버튼으로 정합니다: 임시저장 → 홈페이지 비노출, 게시하기 → 바로 노출.
 *   게시하면 게시물 관리 목록으로 이동하고, 임시저장하면 수정 화면에 머뭅니다.
 * - 본문 편집기(Tiptap)는 이 화면에서만 불러옵니다(next/dynamic, ssr: false).
 * - 저장하지 않고 나가려 하면 확인합니다(useUnsavedChangesGuard).
 * - 이미지·첨부파일은 고르는 즉시 R2에 올라가고(lib/admin/upload-client), 글에는 주소만 저장합니다.
 *   올리는 동안에는 저장 버튼을 잠급니다.
 * - 썸네일을 정하지 않으면 본문의 첫 번째 이미지를 씁니다(lib/post의 resolveThumbnail).
 */
import dynamic from "next/dynamic";
import Link from "next/link";
import { useActionState, useRef, useState, useTransition, type FormEvent } from "react";
import { savePost, type PostFormState } from "@/app/admin/(console)/posts/actions";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useUnsavedChangesGuard } from "@/components/admin/useUnsavedChangesGuard";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Checkbox } from "@/components/common/form/Checkbox";
import { FORM_CONTROL_CLASS, FormError, FormField, FormSelect } from "@/components/common/form/FormField";
import { NEWS_CATEGORIES, NEWS_STATUSES } from "@/constants/news";
import { ADMIN_ROUTES, USER_ROUTES } from "@/constants/routes";
import type { PostEditData } from "@/lib/admin/posts";
import { uploadFile } from "@/lib/admin/upload-client";
import { POST_LIMITS, resolveThumbnail, thumbnailCandidates, toThumbnailChoice, type ThumbnailChoice } from "@/lib/post";
import type { UploadedFile, UploadKind } from "@/lib/upload";
import { AttachmentsField } from "./AttachmentsField";
import { ThumbnailField } from "./ThumbnailField";

const RichTextEditor = dynamic(() => import("./RichTextEditor"), {
  ssr: false,
  loading: () => <div className="h-[calc(30rem+6.25rem)] animate-pulse rounded-lg border border-default bg-subtle" />,
});

export interface PostFormProps {
  /** null이면 새 게시물 */
  post: PostEditData | null;
  /** 오늘 날짜(YYYY-MM-DD). 새 게시물의 게시일 기본값 */
  today: string;
  /** 새 글을 임시저장한 직후 보여 줄 문구 (?saved=draft) */
  savedMessage?: string;
}

const INITIAL_STATE: PostFormState = { status: "idle" };
const BODY_LABEL_ID = "post-body-label";
const BODY_ERROR_ID = "post-body-error";
const SAVE_BUTTON_CLASS = "disabled:pointer-events-none disabled:opacity-40";
const cardClass = "flex flex-col gap-4 rounded-2xl bg-default p-5 md:p-6";

interface PostMedia {
  /** 직접 정한 썸네일. null이면 본문의 첫 번째 이미지 */
  thumbnail: ThumbnailChoice | null;
  files: UploadedFile[];
}

/** 입력칸이 아닌 값(본문·썸네일·첨부파일)을 폼 데이터에 더합니다. */
function withContent(data: FormData, body: string, media: PostMedia) {
  data.set("body", body);
  data.set("thumbnail", resolveThumbnail(media.thumbnail, thumbnailCandidates(body)) ?? "");
  data.set("attachments", JSON.stringify(media.files.map((file) => file.url)));
  return data;
}

/** 저장 여부 비교용 값 (상태는 버튼으로 정하므로 빼고 비교) */
function snapshot(data: FormData) {
  return JSON.stringify(
    ["category", "title", "publishedAt", "pinned", "body", "thumbnail", "attachments"].map((name) => data.get(name)),
  );
}

export function PostForm({ post, today, savedMessage }: PostFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const bodyRef = useRef(post?.body ?? "");
  // 올리기가 동시에 끝나도 서로 덮어쓰지 않도록 최신 값은 ref에 두고, 화면은 state로 그립니다.
  const [bodyImages, setBodyImages] = useState(() => thumbnailCandidates(post?.body));
  const [media, setMedia] = useState<PostMedia>({
    thumbnail: toThumbnailChoice(post?.thumbnail ?? null, bodyImages),
    files: post?.attachments ?? [],
  });
  const mediaRef = useRef(media);
  const [uploading, setUploading] = useState(0);
  const baselineRef = useRef<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [, startTransition] = useTransition();

  const currentSnapshot = () =>
    formRef.current ? snapshot(withContent(new FormData(formRef.current), bodyRef.current, mediaRef.current)) : "";

  const [state, dispatch, pending] = useActionState(async (prev: PostFormState, formData: FormData) => {
    const result = await savePost(post?.id ?? null, prev, formData);
    if (result.status === "saved") {
      // 저장한 내용이 새 기준이 됩니다(저장 중에 더 고친 내용은 그대로 '변경'으로 남음).
      baselineRef.current = snapshot(formData);
      setDirty(currentSnapshot() !== baselineRef.current);
    }
    if (result.fieldErrors) focusFirstError(result.fieldErrors);
    return result;
  }, INITIAL_STATE);

  useUnsavedChangesGuard((dirty || uploading > 0) && !pending);

  const recompute = () => {
    if (baselineRef.current !== null) setDirty(currentSnapshot() !== baselineRef.current);
  };

  const updateBody = (json: string) => {
    bodyRef.current = json;
    const images = thumbnailCandidates(json);
    // 이미지가 그대로면(글자만 고침) 같은 배열을 돌려줘 화면을 다시 그리지 않습니다.
    setBodyImages((prev) => (prev.join() === images.join() ? prev : images));
  };

  const updateMedia = (change: Partial<PostMedia>) => {
    mediaRef.current = { ...mediaRef.current, ...change };
    setMedia(mediaRef.current);
    recompute();
  };

  const upload = async (kind: UploadKind, file: File) => {
    setUploading((count) => count + 1);
    try {
      return await uploadFile(kind, file);
    } finally {
      setUploading((count) => count - 1);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // React 기본 form action은 저장 후 입력칸을 초기화하므로, 직접 보내 입력 내용을 그대로 둡니다.
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const formData = withContent(new FormData(event.currentTarget, submitter), bodyRef.current, mediaRef.current);
    if (uploading > 0) return; // 제목에서 엔터를 누른 경우 등
    if (
      post?.status === "published" &&
      formData.get("status") === "draft" &&
      !window.confirm("게시 중인 글을 임시저장으로 바꾸면 홈페이지에서 내려갑니다. 계속할까요?")
    )
      return;
    startTransition(() => dispatch(formData));
  };

  const errors = state.fieldErrors ?? {};
  const message =
    uploading > 0
      ? "파일을 올리는 중입니다. 끝나면 저장할 수 있습니다."
      : (state.message ?? (state.status === "idle" ? savedMessage : undefined));
  const isError = state.status === "error" && uploading === 0;
  const locked = pending || uploading > 0;
  const status = post ? NEWS_STATUSES.find((s) => s.id === post.status) : undefined;
  const isNew = post === null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} onChange={recompute} noValidate className="flex flex-col gap-6 md:gap-8">
      <AdminPageHeader
        breadcrumb={["관리자", "게시물 관리", isNew ? "새 게시물 작성" : "게시물 수정"]}
        title={isNew ? "게시물 작성" : "게시물 수정"}
        description={
          post?.status === "published"
            ? "게시 중인 글입니다. 저장하면 홈페이지 뉴스 메뉴에 바로 반영됩니다."
            : "게시 상태로 저장하면 홈페이지 뉴스 메뉴에 즉시 노출됩니다."
        }
        actions={
          <>
            <Button href={ADMIN_ROUTES.posts} variant="outline" size="medium" icon={null}>
              취소
            </Button>
            <Button
              type="submit"
              name="status"
              value="draft"
              variant="outline"
              size="medium"
              icon={null}
              disabled={locked}
              className={SAVE_BUTTON_CLASS}
            >
              임시저장
            </Button>
            <Button
              type="submit"
              name="status"
              value="published"
              variant="accent"
              size="medium"
              icon={null}
              disabled={locked}
              className={SAVE_BUTTON_CLASS}
            >
              {pending ? "저장 중…" : "게시하기"}
            </Button>
            {/* 결과 문구 자리는 항상 두어 스크린리더가 바뀐 문구를 읽게 하고, 빈 동안은 공간을 차지하지 않습니다. */}
            <p
              role={isError ? "alert" : "status"}
              className={`basis-full text-caption empty:hidden md:text-right ${isError ? "text-danger" : "text-secondary"}`}
            >
              {message}
            </p>
          </>
        }
      />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Editor Card */}
        <div className="flex min-w-0 flex-1 flex-col gap-6 rounded-2xl bg-default p-5 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row">
            <FormField label="분류" required error={errors.category} className="md:w-70">
              {(field) => (
                <FormSelect
                  {...field}
                  name="category"
                  required
                  defaultValue={post?.category ?? ""}
                  placeholder="분류를 선택하세요"
                  options={NEWS_CATEGORIES}
                />
              )}
            </FormField>
            <FormField label="제목" required error={errors.title} className="min-w-0 flex-1">
              {(field) => (
                <input
                  {...field}
                  name="title"
                  required
                  maxLength={POST_LIMITS.title}
                  defaultValue={post?.title ?? ""}
                  placeholder="제목을 입력하세요"
                  className={FORM_CONTROL_CLASS}
                />
              )}
            </FormField>
          </div>

          <div className="flex flex-col gap-2">
            <p id={BODY_LABEL_ID} className="text-label-m text-primary">
              본문<span aria-hidden className="text-accent"> *</span>
            </p>
            <RichTextEditor
              initialContent={post?.body ?? null}
              labelledBy={BODY_LABEL_ID}
              describedBy={errors.body ? BODY_ERROR_ID : undefined}
              invalid={!!errors.body}
              uploadImage={(file) => upload("image", file)}
              onReady={(json) => {
                // 편집기가 정리한 본문을 기준으로 삼아, 열자마자 '변경됨'이 되지 않게 합니다.
                updateBody(json);
                baselineRef.current = currentSnapshot();
              }}
              onChange={(json) => {
                updateBody(json);
                recompute();
              }}
            />
            {errors.body && <FormError id={BODY_ERROR_ID}>{errors.body}</FormError>}
          </div>
        </div>

        {/* Side */}
        <div className="flex flex-col gap-6 lg:w-100 lg:shrink-0">
          <section aria-labelledby="post-publish-title" className={cardClass}>
            <h2 id="post-publish-title" className="text-title-2 text-primary">
              게시 설정
            </h2>
            <div className="flex flex-col gap-2">
              <p className="text-label-m text-primary">게시 상태</p>
              <div className="flex flex-wrap items-center gap-3">
                {status ? <StatusBadge tone={status.tone} label={status.label} /> : <StatusBadge tone="neutral" label="저장 전" />}
                {post?.status === "published" && (
                  <Link
                    href={USER_ROUTES.newsDetail(post.id)}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-caption text-secondary underline-offset-4 hover:underline"
                  >
                    홈페이지에서 보기
                    <Icon name="open_in_new" className="size-4" />
                  </Link>
                )}
              </div>
            </div>
            <FormField label="게시일" error={errors.publishedAt}>
              {(field) => (
                <input
                  {...field}
                  type="date"
                  name="publishedAt"
                  required
                  defaultValue={post?.publishedAt ?? today}
                  className={FORM_CONTROL_CLASS}
                />
              )}
            </FormField>
            <Checkbox name="pinned" value="1" defaultChecked={post?.pinned ?? false}>
              목록 상단에 고정
            </Checkbox>
          </section>

          <section aria-labelledby="post-thumbnail-title" className={cardClass}>
            <div className="flex flex-col gap-1">
              <h2 id="post-thumbnail-title" className="text-title-2 text-primary">
                썸네일 이미지
              </h2>
              <p className="text-caption text-tertiary">
                목록 카드와 공유 미리보기(OG 이미지)에 사용됩니다. 정하지 않으면 본문의 첫 번째 이미지를 사용합니다.
              </p>
            </div>
            <ThumbnailField
              choice={media.thumbnail}
              bodyImages={bodyImages}
              upload={(file) => upload("image", file)}
              onChange={(thumbnail) => updateMedia({ thumbnail })}
              error={errors.thumbnail}
            />
          </section>

          <section aria-labelledby="post-files-title" className={cardClass}>
            <h2 id="post-files-title" className="text-title-2 text-primary">
              첨부파일
            </h2>
            <AttachmentsField
              files={media.files}
              upload={(file) => upload("attachment", file)}
              onAdd={(file) => updateMedia({ files: [...mediaRef.current.files, file] })}
              onRemove={(url) => updateMedia({ files: mediaRef.current.files.filter((file) => file.url !== url) })}
              error={errors.attachments}
            />
          </section>
        </div>
      </div>
    </form>
  );
}

/** 오류가 난 첫 칸으로 이동합니다. */
function focusFirstError(fieldErrors: NonNullable<PostFormState["fieldErrors"]>) {
  requestAnimationFrame(() => {
    if (fieldErrors.category) document.querySelector<HTMLElement>('[name="category"]')?.focus();
    else if (fieldErrors.title) document.querySelector<HTMLElement>('[name="title"]')?.focus();
    else if (fieldErrors.body) document.querySelector<HTMLElement>(".ProseMirror")?.focus();
    else if (fieldErrors.publishedAt) document.querySelector<HTMLElement>('[name="publishedAt"]')?.focus();
  });
}
