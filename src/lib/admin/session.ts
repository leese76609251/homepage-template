/**
 * 관리자 세션 (서버 전용) — 서명한 쿠키 하나로 로그인 상태를 기억합니다. DB를 거치지 않습니다.
 *
 *   await requireAdmin();          관리자 페이지·서버 액션 맨 앞에서 호출. 로그인 안 됨/만료 → 로그인 페이지로 이동
 *   if (await isAdmin()) …         이동 없이 확인만
 *   await createAdminSession();    로그인 성공 시
 *   await deleteAdminSession();    로그아웃 시
 *
 * - 쿠키 값: "만료시각.서명". 서명은 ADMIN_SESSION_SECRET(HMAC-SHA256)으로 만들어 위조할 수 없습니다.
 *   비밀값을 바꾸면 모든 로그인이 풀립니다.
 * - 관리자 화면의 보안은 레이아웃이 아니라 각 페이지·서버 액션의 requireAdmin()이 책임집니다.
 *   (레이아웃은 페이지 이동 때 다시 실행되지 않고, 서버 액션은 화면과 따로 호출될 수 있습니다)
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { ADMIN_ROUTES } from "@/constants/routes";

const COOKIE_NAME = "leese_admin";
/** 로그인 유지 시간: 8시간 (만료되면 다시 로그인) */
export const ADMIN_SESSION_HOURS = 8;

const encoder = new TextEncoder();

async function getSecret(): Promise<string> {
  const { env } = await getCloudflareContext({ async: true });
  const secret = env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("ADMIN_SESSION_SECRET이 없거나 32자보다 짧습니다.");
  return secret;
}

function toBase64Url(bytes: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/** HMAC-SHA256 서명 (base64url) */
export async function hmac(secret: string, value: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  return toBase64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
}

/** 글자 수가 같으면 내용과 상관없이 같은 시간이 걸리는 비교 (비교 시간으로 값을 추측하지 못하게) */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

type SessionStatus = "valid" | "expired" | "none";

/** 쿠키 확인 결과. 한 요청 안에서는 한 번만 계산합니다(React cache). */
const readSession = cache(async (): Promise<SessionStatus> => {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return "none";

  const [expires, signature] = token.split(".");
  const expiresAt = Number(expires);
  if (!signature || !Number.isFinite(expiresAt)) return "expired";
  if (!safeEqual(signature, await hmac(await getSecret(), expires))) return "expired";
  return expiresAt > Date.now() ? "valid" : "expired";
});

export async function isAdmin(): Promise<boolean> {
  return (await readSession()) === "valid";
}

/** 로그인하지 않았으면 로그인 페이지로 보냅니다. 쿠키가 만료·변조된 경우 '만료' 안내를 함께 띄웁니다. */
export async function requireAdmin(): Promise<void> {
  const status = await readSession();
  if (status === "valid") return;
  redirect(status === "expired" ? `${ADMIN_ROUTES.login}?reason=expired` : ADMIN_ROUTES.login);
}

export async function createAdminSession(): Promise<void> {
  const expiresAt = Date.now() + ADMIN_SESSION_HOURS * 60 * 60 * 1000;
  const value = `${expiresAt}.${await hmac(await getSecret(), String(expiresAt))}`;
  (await cookies()).set(COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: ADMIN_ROUTES.root,
    expires: new Date(expiresAt),
  });
}

export async function deleteAdminSession(): Promise<void> {
  (await cookies()).delete({ name: COOKIE_NAME, path: ADMIN_ROUTES.root });
}
