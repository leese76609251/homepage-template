"use client";

/**
 * 첨부파일 — Figma 'Attachment Card' (파일 목록 + 닫기 버튼으로 빼기 + '파일 추가')
 *
 *   <AttachmentsField files={files} upload={(file) => uploadFile("attachment", file)} onAdd={…} onRemove={…} />
 *
 * - 최대 5개, 파일당 20MB (lib/upload의 MAX_ATTACHMENTS·UPLOAD_RULES). 여러 개를 한 번에 고를 수 있습니다.
 * - 고르는 즉시 R2에 올라가고, 게시물을 저장해야 글에 반영됩니다.
 */
import { useRef, useState } from "react";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { IconButton } from "@/components/common/IconButton";
import { FormError } from "@/components/common/form/FormField";
import { uploadErrorMessage } from "@/lib/admin/upload-client";
import { formatFileSize, getFileFormat } from "@/lib/file";
import { acceptOf, MAX_ATTACHMENTS, UPLOAD_RULES, type UploadedFile } from "@/lib/upload";

export interface AttachmentsFieldProps {
  files: UploadedFile[];
  upload: (file: File) => Promise<UploadedFile>;
  onAdd: (file: UploadedFile) => void;
  onRemove: (url: string) => void;
  /** 저장할 때 서버가 돌려준 오류 */
  error?: string;
}

export function AttachmentsField({ files, upload, onAdd, onRemove, error }: AttachmentsFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  /** 올리는 중인 파일 이름 */
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const full = files.length >= MAX_ATTACHMENTS;
  const messages = uploadErrors.length > 0 ? uploadErrors : error ? [error] : [];

  const pick = async (picked: File[]) => {
    const room = MAX_ATTACHMENTS - files.length;
    const errors: string[] = [];
    // 용량이 클 수 있어 하나씩 차례로 올립니다.
    for (const file of picked.slice(0, room)) {
      setUploading(file.name);
      try {
        onAdd(await upload(file));
      } catch (e) {
        errors.push(`${file.name}: ${uploadErrorMessage(e)}`);
      }
    }
    if (picked.length > room) errors.push(`첨부파일은 ${MAX_ATTACHMENTS}개까지 넣을 수 있어 ${picked.length - room}개는 올리지 않았습니다.`);
    setUploading(null);
    setUploadErrors(errors);
  };

  return (
    <div className="flex flex-col gap-4">
      {files.length > 0 && (
        <ul className="flex flex-col gap-4">
          {files.map((file) => (
            <li key={file.url} className="flex h-15 items-center gap-3 rounded-lg bg-subtle px-4">
              <Icon name="attach_file" className="size-5 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-label-s text-primary" title={file.name}>
                  {file.name}
                </p>
                <p className="text-caption text-tertiary">
                  {getFileFormat(file.name)} · {formatFileSize(file.size)}
                </p>
              </div>
              <IconButton icon="close" label={`${file.name} 빼기`} onClick={() => onRemove(file.url)} />
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-col items-start gap-3">
        <Button
          variant="outline"
          size="medium"
          icon="attach_file"
          disabled={full || uploading !== null}
          onClick={() => {
            setUploadErrors([]);
            inputRef.current?.click();
          }}
          className="disabled:pointer-events-none disabled:opacity-40"
        >
          {uploading !== null ? "올리는 중…" : "파일 추가"}
        </Button>
        <p role="status" className="max-w-full truncate text-caption text-tertiary">
          {uploading !== null
            ? uploading
            : `${UPLOAD_RULES.attachment.formatLabel} · 파일당 20MB · 최대 ${MAX_ATTACHMENTS}개`}
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        hidden
        multiple
        accept={acceptOf("attachment")}
        aria-label="첨부파일 선택"
        onChange={(event) => {
          const picked = [...(event.target.files ?? [])];
          event.target.value = "";
          if (picked.length > 0) void pick(picked);
        }}
      />
      <div role="alert" className="flex flex-col gap-1 empty:hidden">
        {messages.map((message, index) => (
          <FormError key={message} id={`post-files-error-${index}`}>
            {message}
          </FormError>
        ))}
      </div>
    </div>
  );
}
