"use client";

/**
 * 게시물 작성·수정 — Figma '관리자 - 게시물 작성'
 * (Page Header: 취소·임시저장·게시하기 / Editor Card: 언어 탭·제목·본문 / Side: 게시 설정·썸네일·첨부파일)
 *
 *   <PostForm post={null} />                     새 게시물
 *   <PostForm post={data} savedMessage="…" />    수정
 *
 * - 언어 탭: 한 게시물에 한국어(필수)·영어(선택) 버전을 함께 씁니다. 탭마다 제목·본문·첨부파일이 따로 있고,
 *   분류·게시일·상단 고정·썸네일은 함께 씁니다. 영어를 비워 두면 영어 뉴스(/en/news)에 나오지 않습니다.
 *   두 탭의 입력칸은 모두 폼 안에 있어(보이지 않는 탭은 hidden) 한 번에 저장됩니다. 칸 이름은 lib/post의 localizedName.
 * - 상태는 누른 버튼으로 정합니다: 임시저장 → 홈페이지 비노출, 게시하기 → 바로 노출.
 *   게시하면 게시물 관리 목록으로 이동하고, 임시저장하면 수정 화면에 머뭅니다.
 * - 본문 편집기(Tiptap)는 이 화면에서만 불러옵니다(next/dynamic, ssr: false).
 * - 저장하지 않고 나가려 하면 확인합니다(useUnsavedChangesGuard).
 * - 이미지·첨부파일은 고르는 즉시 R2에 올라가고(lib/admin/upload-client), 글에는 주소만 저장합니다.
 *   올리는 동안에는 저장 버튼을 잠급니다.
 * - 썸네일을 정하지 않으면 본문의 첫 번째 이미지를 씁니다(한국어 본문 → 영어 본문 순서, lib/post의 resolveThumbnail).
 * - 저장 오류가 다른 탭에 있으면 그 탭으로 바꿔 보여 줍니다. 탭에는 오류 표시(빨간 점)가 붙습니다.
 */
import dynamic from "next/dynamic";
import Link from "next/link";
import { useActionState, useRef, useState, useTransition, type FormEvent, type KeyboardEvent } from "react";
import { savePost, type PostFormState } from "@/app/admin/(console)/posts/actions";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useUnsavedChangesGuard } from "@/components/admin/useUnsavedChangesGuard";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Checkbox } from "@/components/common/form/Checkbox";
import { FORM_CONTROL_CLASS, FormError, FormField, FormSelect } from "@/components/common/form/FormField";
import { DEFAULT_LOCALE, LOCALES, LOCALE_NAMES, localePath, type Locale } from "@/constants/locales";
import { NEWS_CATEGORIES, NEWS_STATUSES } from "@/constants/news";
import { ADMIN_ROUTES, USER_ROUTES } from "@/constants/routes";
import type { PostEditData } from "@/lib/admin/posts";
import { uploadFile } from "@/lib/admin/upload-client";
import { cn } from "@/lib/cn";
import {
  POST_LIMITS,
  localizedName,
  resolveThumbnail,
  thumbnailCandidates,
  toThumbnailChoice,
  type LocalizedField,
  type ThumbnailChoice,
} from "@/lib/post";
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
const SAVE_BUTTON_CLASS = "disabled:pointer-events-none disabled:opacity-40";
const cardClass = "flex flex-col gap-4 rounded-2xl bg-default p-5 md:p-6";
const CATEGORY_OPTIONS = NEWS_CATEGORIES.map((c) => ({ id: c.id, label: c.label.ko }));
const LOCALIZED_FIELDS: LocalizedField[] = ["title", "body", "attachments"];
const ids = (locale: Locale) => ({
  tab: `post-tab-${locale}`,
  panel: `post-panel-${locale}`,
  bodyLabel: `post-body-label-${locale}`,
  bodyError: `post-body-error-${locale}`,
});

type Bodies = Record<Locale, string>;
type Files = Record<Locale, UploadedFile[]>;

interface PostMedia {
  /** 직접 정한 썸네일. null이면 본문의 첫 번째 이미지 */
  thumbnail: ThumbnailChoice | null;
  files: Files;
}

const byLocale = <T,>(pick: (locale: Locale) => T) => Object.fromEntries(LOCALES.map((l) => [l, pick(l)])) as Record<Locale, T>;
const candidatesOf = (bodies: Bodies) => thumbnailCandidates(...LOCALES.map((locale) => bodies[locale]));

/** 입력칸이 아닌 값(언어별 본문·첨부파일, 썸네일)을 폼 데이터에 더합니다. */
function withContent(data: FormData, bodies: Bodies, media: PostMedia) {
  for (const locale of LOCALES) {
    data.set(localizedName("body", locale), bodies[locale]);
    data.set(localizedName("attachments", locale), JSON.stringify(media.files[locale].map((file) => file.url)));
  }
  data.set("thumbnail", resolveThumbnail(media.thumbnail, candidatesOf(bodies)) ?? "");
  return data;
}

/** 저장 여부 비교용 값 (상태는 버튼으로 정하므로 빼고 비교) */
function snapshot(data: FormData) {
  const names = [
    "category",
    "publishedAt",
    "pinned",
    "thumbnail",
    ...LOCALES.flatMap((locale) => LOCALIZED_FIELDS.map((field) => localizedName(field, locale))),
  ];
  return JSON.stringify(names.map((name) => data.get(name)));
}

export function PostForm({ post, today, savedMessage }: PostFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [active, setActive] = useState<Locale>(DEFAULT_LOCALE);
  const initialBodies = byLocale((locale) => post?.versions[locale]?.body ?? "");
  const bodiesRef = useRef<Bodies>(initialBodies);
  // 올리기가 동시에 끝나도 서로 덮어쓰지 않도록 최신 값은 ref에 두고, 화면은 state로 그립니다.
  const [bodyImages, setBodyImages] = useState(() => candidatesOf(initialBodies));
  const [media, setMedia] = useState<PostMedia>({
    thumbnail: toThumbnailChoice(post?.thumbnail ?? null, bodyImages),
    files: byLocale((locale) => post?.versions[locale]?.attachments ?? []),
  });
  const mediaRef = useRef(media);
  const [uploading, setUploading] = useState(0);
  const baselineRef = useRef<string | null>(null);
  const readyRef = useRef(new Set<Locale>());
  const [dirty, setDirty] = useState(false);
  const [, startTransition] = useTransition();

  const currentSnapshot = () =>
    formRef.current ? snapshot(withContent(new FormData(formRef.current), bodiesRef.current, mediaRef.current)) : "";

  const [state, dispatch, pending] = useActionState(async (prev: PostFormState, formData: FormData) => {
    const result = await savePost(post?.id ?? null, prev, formData);
    if (result.status === "saved") {
      // 저장한 내용이 새 기준이 됩니다(저장 중에 더 고친 내용은 그대로 '변경'으로 남음).
      baselineRef.current = snapshot(formData);
      setDirty(currentSnapshot() !== baselineRef.current);
    }
    if (result.fieldErrors) {
      // 오류가 있는 언어 탭을 엽니다(지금 탭에 오류가 있으면 그대로).
      const errorLocale = (locale: Locale) =>
        LOCALIZED_FIELDS.some((field) => result.fieldErrors?.[localizedName(field, locale)]);
      const target = errorLocale(active) ? active : (LOCALES.find(errorLocale) ?? active);
      setActive(target);
      focusFirstError(result.fieldErrors, target);
    }
    return result;
  }, INITIAL_STATE);

  useUnsavedChangesGuard((dirty || uploading > 0) && !pending);

  const recompute = () => {
    if (baselineRef.current !== null) setDirty(currentSnapshot() !== baselineRef.current);
  };

  const updateBody = (locale: Locale, json: string) => {
    bodiesRef.current = { ...bodiesRef.current, [locale]: json };
    const images = candidatesOf(bodiesRef.current);
    // 이미지가 그대로면(글자만 고침) 같은 배열을 돌려줘 화면을 다시 그리지 않습니다.
    setBodyImages((prev) => (prev.join() === images.join() ? prev : images));
  };

  const updateMedia = (change: Partial<PostMedia>) => {
    mediaRef.current = { ...mediaRef.current, ...change };
    setMedia(mediaRef.current);
    recompute();
  };

  const updateFiles = (locale: Locale, change: (files: UploadedFile[]) => UploadedFile[]) =>
    updateMedia({ files: { ...mediaRef.current.files, [locale]: change(mediaRef.current.files[locale]) } });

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
    const formData = withContent(new FormData(event.currentTarget, submitter), bodiesRef.current, mediaRef.current);
    if (uploading > 0) return; // 제목에서 엔터를 누른 경우 등
    if (
      post?.status === "published" &&
      formData.get("status") === "draft" &&
      !window.confirm("게시 중인 글을 임시저장으로 바꾸면 홈페이지에서 내려갑니다. 계속할까요?")
    )
      return;
    startTransition(() => dispatch(formData));
  };

  /** 탭 목록에서 화살표·Home·End로 탭을 옮깁니다. */
  const handleTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = LOCALES.indexOf(active);
    const next =
      event.key === "ArrowRight" ? (index + 1) % LOCALES.length
      : event.key === "ArrowLeft" ? (index - 1 + LOCALES.length) % LOCALES.length
      : event.key === "Home" ? 0
      : event.key === "End" ? LOCALES.length - 1
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(LOCALES[next]);
    document.getElementById(ids(LOCALES[next]).tab)?.focus();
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
  /** 홈페이지에 나와 있는 언어 버전 (저장된 내용 기준) */
  const liveLocales = post?.status === "published" ? LOCALES.filter((locale) => post.versions[locale]) : [];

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
        {/* Editor Card: 언어 탭 + 언어별 제목·본문 */}
        <div className="flex min-w-0 flex-1 flex-col gap-6 rounded-2xl bg-default p-5 md:p-8">
          <div className="flex flex-col gap-3">
            <div role="tablist" aria-label="작성 언어" className="flex flex-wrap gap-2" onKeyDown={handleTabKey}>
              {LOCALES.map((locale) => {
                const selected = locale === active;
                const hasError = LOCALIZED_FIELDS.some((field) => errors[localizedName(field, locale)]);
                return (
                  <button
                    key={locale}
                    type="button"
                    role="tab"
                    id={ids(locale).tab}
                    aria-selected={selected}
                    aria-controls={ids(locale).panel}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(locale)}
                    className={cn(
                      "flex items-center gap-2 rounded-full border px-4 py-2 text-label-s transition-colors duration-300",
                      selected
                        ? "border-transparent bg-inverse text-inverse"
                        : "border-default bg-default text-secondary hover:border-strong",
                    )}
                  >
                    {LOCALE_NAMES[locale]}
                    <span className={cn("text-caption", selected ? "text-inverse-secondary" : "text-tertiary")}>
                      {locale === DEFAULT_LOCALE ? "필수" : "선택"}
                    </span>
                    {hasError && (
                      <>
                        <span aria-hidden className="size-1.5 rounded-full bg-danger" />
                        <span className="sr-only">(입력 오류 있음)</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="text-caption text-tertiary">
              {active === DEFAULT_LOCALE
                ? "한국어 버전은 꼭 작성해야 합니다. 한국어 뉴스(/news)에 노출됩니다."
                : `${LOCALE_NAMES[active]} 버전을 작성하면 ${LOCALE_NAMES[active]} 뉴스(${localePath(active, USER_ROUTES.news)})에도 노출됩니다. 비워 두면 한국어 뉴스에만 노출됩니다.`}
            </p>
          </div>

          {LOCALES.map((locale) => {
            const id = ids(locale);
            const required = locale === DEFAULT_LOCALE;
            const bodyError = errors[localizedName("body", locale)];
            return (
              <div
                key={locale}
                role="tabpanel"
                id={id.panel}
                aria-labelledby={id.tab}
                hidden={locale !== active}
                className="flex flex-col gap-6"
              >
                <FormField label="제목" required={required} error={errors[localizedName("title", locale)]}>
                  {(field) => (
                    <input
                      {...field}
                      name={localizedName("title", locale)}
                      required={required}
                      maxLength={POST_LIMITS.title}
                      defaultValue={post?.versions[locale]?.title ?? ""}
                      placeholder={required ? "제목을 입력하세요" : `${LOCALE_NAMES[locale]} 제목을 입력하세요`}
                      className={FORM_CONTROL_CLASS}
                    />
                  )}
                </FormField>

                <div className="flex flex-col gap-2">
                  <p id={id.bodyLabel} className="text-label-m text-primary">
                    본문
                    {required && <span aria-hidden className="text-accent"> *</span>}
                  </p>
                  <RichTextEditor
                    initialContent={post?.versions[locale]?.body ?? null}
                    labelledBy={id.bodyLabel}
                    describedBy={bodyError ? id.bodyError : undefined}
                    invalid={!!bodyError}
                    uploadImage={(file) => upload("image", file)}
                    onReady={(json) => {
                      // 편집기가 정리한 본문을 기준으로 삼아, 열자마자 '변경됨'이 되지 않게 합니다(모든 언어 편집기가 준비된 뒤).
                      updateBody(locale, json);
                      readyRef.current.add(locale);
                      if (readyRef.current.size === LOCALES.length) baselineRef.current = currentSnapshot();
                    }}
                    onChange={(json) => {
                      updateBody(locale, json);
                      recompute();
                    }}
                  />
                  {bodyError && <FormError id={id.bodyError}>{bodyError}</FormError>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Side */}
        <div className="flex flex-col gap-6 lg:w-100 lg:shrink-0">
          <section aria-labelledby="post-publish-title" className={cardClass}>
            <h2 id="post-publish-title" className="text-title-2 text-primary">
              게시 설정
            </h2>
            <FormField label="분류" required error={errors.category}>
              {(field) => (
                <FormSelect
                  {...field}
                  name="category"
                  required
                  defaultValue={post?.category ?? ""}
                  placeholder="분류를 선택하세요"
                  options={CATEGORY_OPTIONS}
                />
              )}
            </FormField>
            <div className="flex flex-col gap-2">
              <p className="text-label-m text-primary">게시 상태</p>
              <div className="flex flex-wrap items-center gap-3">
                {status ? <StatusBadge tone={status.tone} label={status.label} /> : <StatusBadge tone="neutral" label="저장 전" />}
                {post &&
                  liveLocales.map((locale) => (
                    <Link
                      key={locale}
                      href={localePath(locale, USER_ROUTES.newsDetail(post.id))}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-caption text-secondary underline-offset-4 hover:underline"
                    >
                      {LOCALE_NAMES[locale]} 보기
                      <Icon name="open_in_new" className="size-4" />
                    </Link>
                  ))}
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
                목록 카드와 공유 미리보기(OG 이미지)에 사용됩니다. 모든 언어가 함께 씁니다. 정하지 않으면 본문의 첫 번째
                이미지를 사용합니다.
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
            <div className="flex flex-col gap-1">
              <h2 id="post-files-title" className="text-title-2 text-primary">
                첨부파일 <span className="text-label-m text-accent">{LOCALE_NAMES[active]}</span>
              </h2>
              <p className="text-caption text-tertiary">
                언어마다 따로 올립니다. 위에서 고른 언어({LOCALE_NAMES[active]}) 버전에 보이는 파일입니다.
              </p>
            </div>
            <AttachmentsField
              key={active}
              files={media.files[active]}
              upload={(file) => upload("attachment", file)}
              onAdd={(file) => updateFiles(active, (files) => [...files, file])}
              onRemove={(url) => updateFiles(active, (files) => files.filter((file) => file.url !== url))}
              error={errors[localizedName("attachments", active)]}
            />
          </section>
        </div>
      </div>
    </form>
  );
}

/** 오류가 난 첫 칸으로 이동합니다. locale: 오류를 보여 줄 언어 탭 */
function focusFirstError(fieldErrors: NonNullable<PostFormState["fieldErrors"]>, locale: Locale) {
  requestAnimationFrame(() => {
    const panel = document.getElementById(ids(locale).panel);
    if (fieldErrors[localizedName("title", locale)])
      panel?.querySelector<HTMLElement>(`[name="${localizedName("title", locale)}"]`)?.focus();
    else if (fieldErrors[localizedName("body", locale)]) panel?.querySelector<HTMLElement>(".ProseMirror")?.focus();
    else if (fieldErrors.category) document.querySelector<HTMLElement>('[name="category"]')?.focus();
    else if (fieldErrors.publishedAt) document.querySelector<HTMLElement>('[name="publishedAt"]')?.focus();
  });
}
