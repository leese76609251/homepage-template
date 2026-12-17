"use server";

/**
 * 관리자 로그인·로그아웃 서버 액션
 *
 *   login   — LoginForm의 useActionState에서 호출. 성공하면 게시물 관리로 이동합니다.
 *   logout  — <form action={logout}><button>로그아웃</button></form>
 *
 * - 비밀번호는 ADMIN_PASSWORD(개발: .dev.vars, 배포: wrangler secret)와 비교합니다.
 * - 5회 연속 실패 시 10분 제한(lib/admin/login-guard.ts). 빈 입력은 실패로 세지 않습니다.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/constants/routes";
import {
  clearLoginFailures,
  getClientIp,
  getLoginLock,
  LOGIN_LOCK_MINUTES,
  LOGIN_MAX_FAILURES,
  recordLoginFailure,
} from "@/lib/admin/login-guard";
import { createAdminSession, deleteAdminSession, hmac, safeEqual } from "@/lib/admin/session";

export type LoginFormState = { error?: string };

const lockMessage = (minutes: number) =>
  `로그인을 ${LOGIN_MAX_FAILURES}회 연속 실패하여 잠시 제한되었습니다. ${minutes}분 후 다시 시도해 주세요.`;

export async function login(_prev: LoginFormState, formData: FormData): Promise<LoginFormState> {
  const password = String(formData.get("password") ?? "");
  if (!password) return { error: "비밀번호를 입력해 주세요." };

  try {
    const ip = await getClientIp();
    const lock = await getLoginLock(ip);
    if (lock) return { error: lockMessage(lock.minutesLeft) };

    const { env } = await getCloudflareContext({ async: true });
    if (!env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) throw new Error("ADMIN_PASSWORD·ADMIN_SESSION_SECRET 미설정");

    // 두 값을 같은 길이의 서명으로 바꿔 비교합니다(비교 시간으로 비밀번호를 추측하지 못하게).
    const [given, expected] = await Promise.all([
      hmac(env.ADMIN_SESSION_SECRET, password),
      hmac(env.ADMIN_SESSION_SECRET, env.ADMIN_PASSWORD),
    ]);

    if (!safeEqual(given, expected)) {
      const result = await recordLoginFailure(ip);
      if (result.locked) return { error: lockMessage(LOGIN_LOCK_MINUTES) };
      return { error: `비밀번호가 올바르지 않습니다. (남은 시도 ${result.remaining}회)` };
    }

    await clearLoginFailures(ip);
    await createAdminSession();
  } catch (error) {
    console.error("[admin] 로그인 처리 실패", error);
    return { error: "일시적인 오류로 로그인하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  }

  // redirect는 내부적으로 예외를 던지므로 try 밖에서 호출합니다.
  redirect(ADMIN_ROUTES.posts);
}

export async function logout(): Promise<void> {
  await deleteAdminSession();
  redirect(ADMIN_ROUTES.login);
}
