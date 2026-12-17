"use client";

/**
 * 썸네일 이미지 — Figma 'Thumbnail Card' (Image Upload: 클릭·끌어다 놓기, 이미지가 있으면 미리보기로 바뀜)
 *
 *   <ThumbnailField choice={choice} bodyImages={urls} upload={(file) => uploadFile("image", file)} onChange={setChoice} />
 *
 * - 정하지 않으면(choice null) 본문의 첫 번째 이미지를 씁니다. 다른 본문 이미지는 아래 'Body Images'에서 고릅니다.
 * - 첫 번째 이미지를 고르면 다시 자동(null)이 됩니다. 따로 올린 이미지를 삭제해도 자동으로 돌아갑니다.
 * - 고르는 즉시 R2에 올라가고, 게시물을 저장해야 글에 반영됩니다.
 */
import Image from "next/image";
import { useRef, useState, type DragEvent } from "react";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { FormError } from "@/components/common/form/FormField";
import { uploadErrorMessage } from "@/lib/admin/upload-client";
import { cn } from "@/lib/cn";
import { resolveThumbnail, type ThumbnailChoice } from "@/lib/post";
import { acceptOf, isMediaUrl, type UploadedFile } from "@/lib/upload";

export interface ThumbnailFieldProps {
  /** 직접 정한 썸네일. null이면 본문의 첫 번째 이미지 */
  choice: ThumbnailChoice | null;
  /** 썸네일로 쓸 수 있는 본문 이미지 주소 (나오는 순서) */
  bodyImages: string[];
  upload: (file: File) => Promise<UploadedFile>;
  onChange: (choice: ThumbnailChoice | null) => void;
  /** 저장할 때 서버가 돌려준 오류 */
  error?: string;
}

const ERROR_ID = "post-thumbnail-error";
const BODY_IMAGES_ID = "post-thumbnail-body-images";

export function ThumbnailField({ choice, bodyImages, upload, onChange, error }: ThumbnailFieldProps) {
  const value = resolveThumbnail(choice, bodyImages);
  /** 따로 올린 이미지를 쓰는 중 (본문 이미지가 아님) */
  const uploaded = choice !== null && value === choice.url && !choice.fromBody;
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const message = uploadError || error;

  const pick = async (file: File | undefined) => {
    if (!file || busy) return;
    setBusy(true);
    setUploadError("");
    try {
      onChange({ url: (await upload(file)).url, fromBody: false });
    } catch (e) {
      setUploadError(uploadErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const dropProps = {
    onDragOver: (event: DragEvent) => {
      event.preventDefault();
      setOver(true);
    },
    onDragLeave: () => setOver(false),
    onDrop: (event: DragEvent) => {
      event.preventDefault();
      setOver(false);
      void pick(event.dataTransfer.files[0]);
    },
  };

  return (
    <div className="flex flex-col gap-3">
      {value ? (
        <>
          <div
            {...dropProps}
            className={cn("relative aspect-[1200/750] overflow-hidden rounded-lg bg-muted", over && "outline-2 outline-accent-500")}
          >
            <Image
              src={value}
              alt="현재 썸네일"
              fill
              unoptimized={isMediaUrl(value)}
              sizes="400px"
              className={cn("object-cover transition-opacity duration-300", busy && "opacity-40")}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="medium" icon={null} disabled={busy} onClick={() => inputRef.current?.click()}>
              {busy ? "올리는 중…" : uploaded ? "이미지 변경" : "다른 이미지 업로드"}
            </Button>
            {uploaded && (
              <Button
                variant="outline"
                size="medium"
                icon={null}
                disabled={busy}
                onClick={() => {
                  setUploadError("");
                  onChange(null);
                }}
              >
                삭제
              </Button>
            )}
          </div>
          {/* Body Images: 지금 쓰는 것 말고 고를 이미지가 있을 때만 */}
          {bodyImages.some((url) => url !== value) && (
            <div className="flex flex-col gap-2 pt-1">
              <p id={BODY_IMAGES_ID} className="text-label-s text-primary">
                본문 이미지에서 선택
              </p>
              <ul aria-labelledby={BODY_IMAGES_ID} className="grid grid-cols-4 gap-2">
                {bodyImages.map((url, index) => {
                  const selected = url === value;
                  return (
                    <li key={url}>
                      <button
                        type="button"
                        aria-label={`본문 이미지 ${index + 1}을 썸네일로 사용`}
                        aria-pressed={selected}
                        disabled={busy}
                        onClick={() => {
                          setUploadError("");
                          onChange(index === 0 ? null : { url, fromBody: true });
                        }}
                        className="group relative block aspect-[1200/750] w-full overflow-hidden rounded-sm bg-muted"
                      >
                        <Image src={url} alt="" fill unoptimized sizes="100px" className="object-cover" />
                        <span
                          aria-hidden
                          className={cn(
                            "absolute inset-0 rounded-sm transition-colors duration-300",
                            selected ? "border-2 border-accent-500" : "group-hover:bg-black/20",
                          )}
                        />
                        {selected && (
                          <span aria-hidden className="absolute top-1 right-1 rounded-full bg-accent p-0.5 text-inverse">
                            <Icon name="check" className="size-3" />
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </>
      ) : (
        <button
          type="button"
          {...dropProps}
          onClick={() => inputRef.current?.click()}
          aria-disabled={busy}
          aria-describedby={message ? ERROR_ID : undefined}
          className={cn(
            "flex h-50 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 text-center transition-colors duration-300 hover:bg-muted",
            over ? "border-accent-500 bg-muted" : message ? "border-danger bg-subtle" : "border-strong bg-subtle",
          )}
        >
          <Icon name="image" className="size-8 text-tertiary" />
          <span className="text-label-s text-primary">
            {busy ? "이미지를 올리는 중…" : "이미지를 끌어다 놓거나 클릭하여 업로드"}
          </span>
          <span className="text-caption text-tertiary">JPG·PNG·WEBP, 5MB 이하 · 권장 1200×750</span>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={acceptOf("image")}
        aria-label="썸네일 이미지 파일"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = ""; // 같은 파일을 다시 골라도 동작하게 비웁니다.
          void pick(file);
        }}
      />
      <div role="alert" className="empty:hidden">
        {message && <FormError id={ERROR_ID}>{message}</FormError>}
      </div>
    </div>
  );
}
