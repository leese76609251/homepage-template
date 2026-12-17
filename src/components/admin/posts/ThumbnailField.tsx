"use client";

/**
 * 썸네일 이미지 — Figma 'Thumbnail Card > Image Upload' (클릭·끌어다 놓기, 올린 뒤에는 미리보기로 바뀜)
 *
 *   <ThumbnailField value={url} upload={(file) => uploadFile("image", file)} onChange={setUrl} />
 *
 * - 고르는 즉시 R2에 올라가고, 게시물을 저장해야 글에 반영됩니다.
 */
import Image from "next/image";
import { useRef, useState, type DragEvent } from "react";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { FormError } from "@/components/common/form/FormField";
import { uploadErrorMessage } from "@/lib/admin/upload-client";
import { cn } from "@/lib/cn";
import { acceptOf, isMediaUrl, type UploadedFile } from "@/lib/upload";

export interface ThumbnailFieldProps {
  value: string | null;
  upload: (file: File) => Promise<UploadedFile>;
  onChange: (url: string | null) => void;
  /** 저장할 때 서버가 돌려준 오류 */
  error?: string;
}

const ERROR_ID = "post-thumbnail-error";

export function ThumbnailField({ value, upload, onChange, error }: ThumbnailFieldProps) {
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
      onChange((await upload(file)).url);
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
              {busy ? "올리는 중…" : "이미지 변경"}
            </Button>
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
          </div>
        </>
      ) : (
        <button
          type="button"
          {...dropProps}
          onClick={() => inputRef.current?.click()}
          aria-disabled={busy}
          aria-describedby={message ? ERROR_ID : undefined}
          className={cn(
            "flex h-50 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-strong bg-subtle px-4 text-center transition-colors duration-300 hover:bg-muted",
            over && "border-accent bg-muted",
            message && "border-danger",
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
