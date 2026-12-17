/**
 * 관리자 로그인 시도 제한 (서버 전용) — 같은 IP에서 5회 연속 실패하면 10분간 로그인을 막습니다.
 * 기록은 D1 admin_login_attempts 테이블(migrations/0002)에 남깁니다.
 *
 *   const lock = await getLoginLock(ip);         제한 중이면 { minutesLeft }
 *   const result = await recordLoginFailure(ip); 실패 기록 → { remaining } 또는 { locked: true }
 *   await clearLoginFailures(ip);                성공 시 기록 삭제
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { headers } from "next/headers";

export const LOGIN_MAX_FAILURES = 5;
export const LOGIN_LOCK_MINUTES = 10;

async function db() {
  return (await getCloudflareContext({ async: true })).env.DB;
}

/** 요청한 사람의 IP. Cloudflare가 붙여 주는 헤더를 쓰고, 개발 환경처럼 없으면 'local'로 묶습니다. */
export async function getClientIp(): Promise<string> {
  const h = await headers();
  return h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}

interface AttemptRow {
  failures: number;
  locked_until: string | null;
}

async function getRow(ip: string) {
  return (await db())
    .prepare("SELECT failures, locked_until FROM admin_login_attempts WHERE ip = ?")
    .bind(ip)
    .first<AttemptRow>();
}

/** 제한 중이면 남은 시간(분, 올림)을, 아니면 null을 돌려줍니다. */
export async function getLoginLock(ip: string): Promise<{ minutesLeft: number } | null> {
  const row = await getRow(ip);
  if (!row?.locked_until) return null;
  const msLeft = new Date(row.locked_until).getTime() - Date.now();
  return msLeft > 0 ? { minutesLeft: Math.ceil(msLeft / 60000) } : null;
}

export async function recordLoginFailure(ip: string): Promise<{ locked: true } | { locked: false; remaining: number }> {
  const row = await getRow(ip);
  // 제한 시간이 지난 기록은 처음부터 다시 셉니다.
  const failures = (row && !row.locked_until ? row.failures : 0) + 1;

  if (failures >= LOGIN_MAX_FAILURES) {
    const lockedUntil = new Date(Date.now() + LOGIN_LOCK_MINUTES * 60000).toISOString();
    await (await db())
      .prepare(
        "INSERT INTO admin_login_attempts (ip, failures, locked_until) VALUES (?, 0, ?) " +
          "ON CONFLICT(ip) DO UPDATE SET failures = 0, locked_until = excluded.locked_until",
      )
      .bind(ip, lockedUntil)
      .run();
    return { locked: true };
  }

  await (await db())
    .prepare(
      "INSERT INTO admin_login_attempts (ip, failures, locked_until) VALUES (?, ?, NULL) " +
        "ON CONFLICT(ip) DO UPDATE SET failures = excluded.failures, locked_until = NULL",
    )
    .bind(ip, failures)
    .run();
  return { locked: false, remaining: LOGIN_MAX_FAILURES - failures };
}

export async function clearLoginFailures(ip: string): Promise<void> {
  await (await db()).prepare("DELETE FROM admin_login_attempts WHERE ip = ?").bind(ip).run();
}
