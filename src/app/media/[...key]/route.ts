/**
 * R2 파일 내보내기 (공개) — GET /media/posts/images/2026/12/….jpg
 * - 키는 무작위라 같은 주소의 내용이 바뀌지 않으므로 브라우저에 오래 저장합니다.
 * - 첨부파일은 올릴 때의 이름으로 내려받습니다.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { isMediaKey, UPLOAD_RULES } from "@/lib/upload";

export async function GET(_request: Request, { params }: RouteContext<"/media/[...key]">) {
  const key = (await params).key.join("/");
  if (!isMediaKey(key)) return new Response(null, { status: 404 });
  const object = await (await getCloudflareContext({ async: true })).env.MEDIA.get(key);
  if (!object) return new Response(null, { status: 404 });

  const headers = new Headers({
    "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
    "Content-Length": String(object.size),
    "Cache-Control": "public, max-age=31536000, immutable",
    ETag: object.httpEtag,
    "X-Content-Type-Options": "nosniff",
  });
  if (key.startsWith(`${UPLOAD_RULES.attachment.folder}/`)) {
    const name = (object.customMetadata?.name ?? "").replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
    headers.set("Content-Disposition", name ? `attachment; filename*=UTF-8''${name}` : "attachment");
  }
  return new Response(object.body, { headers });
}
