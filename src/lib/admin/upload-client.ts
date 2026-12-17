/**
 * 파일 올리기 (브라우저, 관리자 화면) — POST /admin/uploads
 *
 *   const { url, name, size } = await uploadFile("image", file);
 *
 * 실패하면 화면에 그대로 보여 줄 수 있는 문구의 Error를 던집니다.
 */
import { ADMIN_ROUTES } from "@/constants/routes";
import { checkFile, type UploadedFile, type UploadKind } from "@/lib/upload";

export async function uploadFile(kind: UploadKind, file: File): Promise<UploadedFile> {
  const problem = checkFile(kind, file.name, file.size);
  if (problem) throw new Error(problem);

  let response: Response;
  try {
    response = await fetch(`${ADMIN_ROUTES.uploads}?kind=${kind}`, {
      method: "POST",
      headers: { "Content-Type": "application/octet-stream", "X-File-Name": encodeURIComponent(file.name) },
      body: file,
    });
  } catch {
    throw new Error("파일을 올리지 못했습니다. 인터넷 연결을 확인해 주세요.");
  }
  const result = (await response.json().catch(() => null)) as (UploadedFile & { error?: string }) | null;
  if (!response.ok || !result?.url) throw new Error(result?.error ?? "파일을 올리지 못했습니다. 잠시 후 다시 시도해 주세요.");
  return result;
}

/** 오류 → 화면 문구 */
export const uploadErrorMessage = (error: unknown) => (error instanceof Error ? error.message : "파일을 올리지 못했습니다.");
