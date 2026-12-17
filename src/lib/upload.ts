/**
 * 파일 업로드 규칙 (브라우저·서버 공용)
 *
 *   checkFile("image", file.name, file.size)   → 오류 문구 또는 null (올리기 전 검사)
 *   detectFormat("image", name, bytes)         → { ext, contentType } 또는 null (서버: 실제 내용으로 형식 확인)
 *   mediaUrl(key) / mediaKeys(text)            → "/media/…" 주소 만들기 / 글 안에서 쓰인 키 모두 찾기
 *   isMediaUrl(src)                            → R2 파일 주소인지
 *
 * - 파일은 R2(MEDIA 버킷)에 저장하고 /media/{key} 로 내보냅니다(app/media). D1에는 이 주소만 저장합니다.
 * - next/image에 R2 파일을 넣을 때는 unoptimized={isMediaUrl(src)}가 꼭 필요합니다.
 *   배포 환경의 /_next/image는 public 폴더 파일만 읽을 수 있어, 빼면 개발에서는 보여도 배포 후 깨집니다.
 * - 형식을 늘리려면 아래 formats와 SIGNATURES를 함께 고칩니다.
 */
export type UploadKind = "image" | "attachment";

/** 업로드 결과 */
export interface UploadedFile {
  url: string;
  name: string;
  size: number;
}

const MB = 1024 * 1024;

export const UPLOAD_RULES = {
  image: {
    folder: "posts/images",
    maxBytes: 5 * MB,
    /** 확장자 → Content-Type */
    formats: { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" },
    formatLabel: "JPG·PNG·WEBP",
  },
  attachment: {
    folder: "posts/files",
    maxBytes: 20 * MB,
    formats: {
      pdf: "application/pdf",
      hwp: "application/x-hwp",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      zip: "application/zip",
    },
    formatLabel: "PDF·HWP·DOCX·XLSX·ZIP",
  },
} as const satisfies Record<
  UploadKind,
  { folder: string; maxBytes: number; formats: Record<string, string>; formatLabel: string }
>;

/** 게시물 하나에 넣을 수 있는 첨부파일 수 */
export const MAX_ATTACHMENTS = 5;

export const isUploadKind = (value: unknown): value is UploadKind => value === "image" || value === "attachment";

/** <input type="file" accept="…"> 값 */
export const acceptOf = (kind: UploadKind) =>
  Object.keys(UPLOAD_RULES[kind].formats)
    .map((ext) => `.${ext}`)
    .join(",");

const extensionOf = (name: string) => /\.([a-z0-9]+)$/i.exec(name)?.[1].toLowerCase() ?? "";

export function checkFile(kind: UploadKind, name: string, size: number): string | null {
  const { formats, formatLabel, maxBytes } = UPLOAD_RULES[kind];
  if (!(extensionOf(name) in formats)) return `${formatLabel} 파일만 올릴 수 있습니다.`;
  if (size === 0) return "빈 파일은 올릴 수 없습니다.";
  if (size > maxBytes) return `${maxBytes / MB}MB 이하 파일만 올릴 수 있습니다.`;
  return null;
}

const startsWith = (bytes: Uint8Array, signature: number[], offset = 0) =>
  signature.every((value, i) => bytes[offset + i] === value);
const ascii = (text: string) => [...text].map((c) => c.charCodeAt(0));

const isZip = (b: Uint8Array) => startsWith(b, [0x50, 0x4b, 0x03, 0x04]) || startsWith(b, [0x50, 0x4b, 0x05, 0x06]);
/** 한글 5.0, 암호를 건 오피스 문서가 쓰는 묶음 형식 */
const isCompound = (b: Uint8Array) => startsWith(b, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);

/** 파일 앞부분으로 실제 형식을 확인합니다(확장자만 바꾼 파일 차단). */
const SIGNATURES: Record<string, (bytes: Uint8Array) => boolean> = {
  jpg: (b) => startsWith(b, [0xff, 0xd8, 0xff]),
  png: (b) => startsWith(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  webp: (b) => startsWith(b, ascii("RIFF")) && startsWith(b, ascii("WEBP"), 8),
  pdf: (b) => startsWith(b, ascii("%PDF-")),
  hwp: (b) => isCompound(b) || startsWith(b, ascii("HWP Document File")),
  docx: (b) => isZip(b) || isCompound(b),
  xlsx: (b) => isZip(b) || isCompound(b),
  zip: isZip,
};

export function detectFormat(kind: UploadKind, name: string, bytes: Uint8Array): { ext: string; contentType: string } | null {
  const formats: Record<string, string> = UPLOAD_RULES[kind].formats;
  // 이미지는 확장자가 잘못 붙은 경우가 흔해 실제 내용으로 정하고, 첨부파일은 확장자와 내용이 맞아야 합니다.
  const candidates = kind === "image" ? ["jpg", "png", "webp"] : [extensionOf(name)];
  const ext = candidates.find((candidate) => candidate in formats && SIGNATURES[candidate]?.(bytes));
  return ext ? { ext, contentType: formats[ext] } : null;
}

export const MEDIA_PREFIX = "/media/";
const KEY_PATTERN = "posts/(?:images|files)/\\d{4}/\\d{2}/[0-9a-f-]{36}\\.[a-z0-9]+";

export const mediaUrl = (key: string) => `${MEDIA_PREFIX}${key}`;
export const isMediaKey = (key: string) => new RegExp(`^${KEY_PATTERN}$`).test(key);
export const isMediaUrl = (src: string | null | undefined) =>
  !!src?.startsWith(MEDIA_PREFIX) && isMediaKey(src.slice(MEDIA_PREFIX.length));

/** 글(본문 JSON·주소 목록 등) 안에 나오는 R2 키를 중복 없이 모읍니다. */
export function mediaKeys(...texts: (string | null | undefined)[]): string[] {
  const keys = new Set<string>();
  for (const text of texts)
    for (const match of (text ?? "").matchAll(new RegExp(`${MEDIA_PREFIX}(${KEY_PATTERN})`, "g"))) keys.add(match[1]);
  return [...keys];
}
