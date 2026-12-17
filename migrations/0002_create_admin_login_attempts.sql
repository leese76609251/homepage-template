-- 관리자 로그인 실패 기록 (IP별). 5회 연속 실패 시 10분간 로그인 제한에 사용합니다. (lib/admin/login-guard.ts)
CREATE TABLE admin_login_attempts (
  ip TEXT PRIMARY KEY,
  failures INTEGER NOT NULL DEFAULT 0,  -- 연속 실패 횟수 (성공하거나 제한이 걸리면 0으로)
  locked_until TEXT                      -- 제한 해제 시각 UTC ISO 8601, 제한 중이 아니면 NULL
);
