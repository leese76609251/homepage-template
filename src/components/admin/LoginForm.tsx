"use client";

/**
 * 관리자 로그인 폼 — Figma '관리자 - 로그인' > Login Card > Form (비밀번호 + 로그인)
 *
 *   <LoginForm notice={expired ? "로그인 시간이 만료되었습니다…" : undefined} />
 *
 * - 서버 액션 login(app/admin/login/actions.ts)이 비밀번호 확인·시도 제한·세션 발급을 합니다.
 * - 실패 문구는 입력칸 아래에 표시하고, 다시 입력하기 쉽게 입력칸을 비운 뒤 포커스를 돌려줍니다.
 */
import { useActionState, useEffect, useRef } from "react";
import { login, type LoginFormState } from "@/app/admin/login/actions";
import { Button } from "@/components/common/Button";
import { FORM_CONTROL_CLASS, FormField } from "@/components/common/form/FormField";

const INITIAL_STATE: LoginFormState = {};

export function LoginForm({ notice }: { notice?: string }) {
  const [state, formAction, pending] = useActionState(login, INITIAL_STATE);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.error) inputRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      {notice && !state.error && (
        <p role="status" className="rounded-lg bg-subtle px-4 py-3 text-body-s text-secondary">
          {notice}
        </p>
      )}
      <FormField label="비밀번호" error={state.error}>
        {(field) => (
          <input
            {...field}
            ref={inputRef}
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            placeholder="비밀번호를 입력하세요"
            className={FORM_CONTROL_CLASS}
          />
        )}
      </FormField>
      <Button type="submit" icon={null} disabled={pending} className="w-full disabled:opacity-60">
        {pending ? "확인 중입니다…" : "로그인"}
      </Button>
    </form>
  );
}
