/**
 * 체크박스 — Figma 'Checkbox' (Checked=Off/On)
 *
 *   <Checkbox name="agree" required>개인정보 수집 및 이용에 동의합니다. (필수)</Checkbox>
 *   <Checkbox name="agree" error="동의해 주세요.">…</Checkbox>   오류 문구는 아래 줄에 표시
 *
 * - 기본 체크박스(appearance-none)에 모양만 입혀 키보드·스크린 리더 동작은 그대로입니다.
 * - 라벨 글자를 눌러도 체크됩니다. 상자만 필요하면 CheckboxBox를 씁니다.
 */
import { useId, type ComponentProps, type InputHTMLAttributes, type ReactNode } from "react";
import { Icon } from "@/components/common/Icon";
import { cn } from "@/lib/cn";
import { FormError } from "./FormField";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  children: ReactNode;
  error?: string;
}

export function Checkbox({ children, error, className, ...rest }: CheckboxProps) {
  const errorId = `${useId()}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label className="flex cursor-pointer items-start gap-2">
        {/* 1줄 높이(1.6em) 안에서 상자를 세로 가운데에 둡니다. 글이 여러 줄이 되면 첫 줄에 맞춥니다. */}
        <CheckboxBox
          className="h-[1.6em] text-body-s"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...rest}
        />
        <span className="text-body-s text-primary">{children}</span>
      </label>
      {error && <FormError id={errorId}>{error}</FormError>}
    </div>
  );
}

/**
 * 글자 없이 상자만 있는 체크박스 (표의 행 선택 등). 라벨이 없으니 aria-label을 꼭 넘깁니다.
 *   <CheckboxBox aria-label="48번 문의 선택" checked={…} onChange={…} />
 */
export function CheckboxBox({ className, ...rest }: Omit<ComponentProps<"input">, "type">) {
  return (
    <span className={cn("relative flex shrink-0 items-center", className)}>
      <input
        type="checkbox"
        className="peer size-5 cursor-pointer appearance-none rounded-sm border border-strong bg-default transition-colors duration-300 checked:bg-inverse indeterminate:bg-inverse aria-invalid:border-danger"
        {...rest}
      />
      <Icon
        name="check"
        className="pointer-events-none absolute left-0.5 size-4 text-inverse opacity-0 transition-opacity duration-300 peer-checked:opacity-100"
      />
      {/* 일부만 선택된 상태(전체 선택 칸) */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1.25 h-0.5 w-2.5 rounded-full bg-default opacity-0 peer-indeterminate:opacity-100"
      />
    </span>
  );
}
