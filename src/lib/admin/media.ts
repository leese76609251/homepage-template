/**
 * R2 파일 저장·정리 (서버 전용, 관리자만)
 *
 *   await saveUpload("image", "사진.jpg", bytes);        R2에 저장 → { url, name, size } 또는 { error }
 *   await findUpload("/media/posts/files/…");            올라온 첨부파일의 이름·크기 (없으면 null)
 *   mediaChangeStatements(db, before, after)             게시물 저장 batch에 함께 넣을 대기열 갱신 문
 *   await removeUnusedMedia(keys);                       어느 게시물에서도 쓰지 않는 파일만 즉시 삭제
 *   await sweepMedia();                                  대기열에서 하루 지난 파일 정리 (실패해도 던지지 않음)
 *
 * 파일은 고르는 즉시 R2에 올라가므로 저장하지 않고 나가면 남습니다. 그래서 올릴 때 대기열(media_cleanup)에 적고,
 * 게시물을 저장하면 뺍니다. 게시물에서 뺀 파일도 바로 지우지 않고 대기열에 하루 둡니다(편집기에서 되돌리기 대비).
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { checkFile, detectFormat, mediaKeys, mediaUrl, UPLOAD_RULES, type UploadedFile, type UploadKind } from "@/lib/upload";
import { requireAdmin } from "./session";

const MAX_NAME_LENGTH = 150;
const SWEEP_LIMIT = 50;

async function bindings() {
  return (await getCloudflareContext({ async: true })).env;
}

/** 표시·내려받기용 파일 이름 정리 (맥에서 풀어진 한글 합치기, 경로·제어 문자 제거, 길이 제한) */
function cleanName(name: string): string {
  const safe = name.normalize("NFC").replace(/[\u0000-\u001f\u007f]/g, "").replace(/[\\/]/g, "_").trim();
  if (safe.length <= MAX_NAME_LENGTH) return safe;
  const dot = safe.lastIndexOf(".");
  return `${safe.slice(0, MAX_NAME_LENGTH - (safe.length - dot))}${safe.slice(dot)}`;
}

export async function saveUpload(kind: UploadKind, rawName: string, bytes: ArrayBuffer): Promise<UploadedFile | { error: string }> {
  await requireAdmin();
  const name = cleanName(rawName);
  const problem = checkFile(kind, name, bytes.byteLength);
  if (problem) return { error: problem };
  const format = detectFormat(kind, name, new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 64)));
  if (!format) return { error: "파일 내용이 확장자와 다르거나 손상되었습니다." };

  const { DB, MEDIA } = await bindings();
  const [year, month] = new Date().toISOString().split("-");
  const key = `${UPLOAD_RULES[kind].folder}/${year}/${month}/${crypto.randomUUID()}.${format.ext}`;

  // 대기열에 먼저 적어, 저장 도중 끊겨도 나중에 정리되게 합니다.
  await DB.prepare("INSERT INTO media_cleanup (key) VALUES (?)").bind(key).run();
  await MEDIA.put(key, bytes, {
    httpMetadata: { contentType: format.contentType },
    customMetadata: { name: encodeURIComponent(name) },
  });
  return { url: mediaUrl(key), name, size: bytes.byteLength };
}

export async function findUpload(url: string): Promise<UploadedFile | null> {
  await requireAdmin();
  const [key] = mediaKeys(url);
  if (!key || mediaUrl(key) !== url) return null;
  const object = await (await bindings()).MEDIA.head(key);
  if (!object) return null;
  return { url, name: decodeURIComponent(object.customMetadata?.name ?? key.split("/").pop() ?? key), size: object.size };
}

/** before: 저장 전 쓰던 키, after: 저장할 키 */
export function mediaChangeStatements(database: D1Database, before: string[], after: string[]): D1PreparedStatement[] {
  const removed = before.filter((key) => !after.includes(key));
  return [
    database.prepare("DELETE FROM media_cleanup WHERE key IN (SELECT value FROM json_each(?))").bind(JSON.stringify(after)),
    database
      .prepare(
        "INSERT INTO media_cleanup (key) SELECT value FROM json_each(?) WHERE true ON CONFLICT(key) DO UPDATE SET created_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')",
      )
      .bind(JSON.stringify(removed)),
  ];
}

export async function removeUnusedMedia(keys: string[]): Promise<void> {
  await requireAdmin();
  if (keys.length === 0) return;
  const { DB, MEDIA } = await bindings();
  const list = JSON.stringify(keys);
  // 본문을 복사해 여러 글(또는 한 글의 여러 언어 버전)이 같은 파일을 쓸 수 있으므로, 남은 글에서 쓰는 파일은 지우지 않습니다.
  const { results } = await DB.prepare(
    `SELECT k.value AS key FROM json_each(?1) AS k
     WHERE NOT EXISTS (SELECT 1 FROM posts WHERE instr(COALESCE(body, ''), k.value) > 0 OR instr(COALESCE(thumbnail, ''), k.value) > 0)
       AND NOT EXISTS (SELECT 1 FROM post_translations WHERE instr(COALESCE(body, ''), k.value) > 0)
       AND NOT EXISTS (SELECT 1 FROM post_attachments WHERE instr(url, k.value) > 0)`,
  )
    .bind(list)
    .all<{ key: string }>();
  if (results.length > 0) await MEDIA.delete(results.map((row) => row.key));
  await DB.prepare("DELETE FROM media_cleanup WHERE key IN (SELECT value FROM json_each(?))").bind(list).run();
}

export async function sweepMedia(): Promise<void> {
  await requireAdmin();
  try {
    const { results } = await (await bindings()).DB
      .prepare("SELECT key FROM media_cleanup WHERE created_at < strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-1 day') LIMIT ?")
      .bind(SWEEP_LIMIT)
      .all<{ key: string }>();
    await removeUnusedMedia(results.map((row) => row.key));
  } catch (error) {
    console.error("[admin] 쓰지 않는 파일 정리 실패 (다음에 다시 시도)", error);
  }
}
