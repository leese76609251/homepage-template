/**
 * 파일 올리기 — POST /admin/uploads?kind=image|attachment
 * 본문은 파일 그대로, 이름은 X-File-Name 헤더(encodeURIComponent)로 받습니다. 응답: { url, name, size } 또는 { error }
 * 관리자 쿠키가 /admin 아래에서만 전송되므로 주소도 /admin 아래에 둡니다.
 */
import { saveUpload, sweepMedia } from "@/lib/admin/media";
import { isAdmin } from "@/lib/admin/session";
import { isUploadKind, UPLOAD_RULES } from "@/lib/upload";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  // 화면 이동(redirect) 대신 오류 문구로 알려, 작성 중인 글을 잃지 않게 합니다.
  if (!(await isAdmin())) return fail("로그인이 만료되었습니다. 새 탭에서 다시 로그인한 뒤 시도해 주세요.", 401);

  const kind = new URL(request.url).searchParams.get("kind");
  if (!isUploadKind(kind)) return fail("잘못된 요청입니다.", 400);
  // 너무 큰 파일은 읽기 전에 거절합니다(정확한 크기는 저장할 때 다시 확인).
  const { maxBytes } = UPLOAD_RULES[kind];
  if (Number(request.headers.get("content-length")) > maxBytes)
    return fail(`${maxBytes / 1024 / 1024}MB 이하 파일만 올릴 수 있습니다.`, 413);

  try {
    const name = decodeURIComponent(request.headers.get("x-file-name") ?? "");
    const result = await saveUpload(kind, name, await request.arrayBuffer());
    if ("error" in result) return fail(result.error, 400);
    await sweepMedia();
    return Response.json(result);
  } catch (error) {
    console.error("[admin] 파일 업로드 실패", error);
    return fail("파일을 올리지 못했습니다. 잠시 후 다시 시도해 주세요.", 500);
  }
}
