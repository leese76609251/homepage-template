/**
 * 폼 입력 필드 — Figma 'Form Field' (Label + Control + 오류 문구). Type: Input · Select · Textarea
 *
 *   <FormField label="담당자명" required error={errors.name}>
 *     {(field) => <input {...field} name="name" required className={FORM_CONTROL_CLASS} placeholder="이름을 입력하세요" />}
 *   </FormField>
 *
 *   <FormField label="문의 유형" required>
 *     {(field) => <FormSelect {...field} name="type" required placeholder="문의 유형을 선택하세요" options={[…]} />}
 *   </FormField>
 *
 * - children은 field(id·aria-invalid·aria-describedby)를 받아 컨트롤을 그리는 함수입니다. 컨트롤에 그대로 펼쳐 넣습니다.
 *   라벨 연결, 오류 상태(빨간 테두리), 오류 문구 읽기가 자동으로 맞춰집니다.
 * - required: 라벨 옆 '*' 표시만 합니다. 실제 필수 처리는 컨트롤의 required 속성으로 합니다(스크린 리더가 '필수'로 읽음).
 * - 폭은 부모를 꽉 채웁니다(Figma FILL). 두 칸 배치는 부모 grid에서 합니다.
 */
import { useId, type ReactNode, type SelectHTMLAttributes } from "react";
import { Icon } from "@/components/common/Icon";
import { cn } from "@/lib/cn";

/** Input·Select·Textarea 공통 모양 (Textarea는 FORM_TEXTAREA_CLASS를 함께 씁니다). 오류 시 aria-invalid로 빨간 테두리 */
export const FORM_CONTROL_CLASS =
  "h-14 w-full rounded-lg border border-default bg-default px-4 text-body-s text-primary transition-colors duration-300 placeholder:text-tertiary hover:border-gray-300 focus:border-strong focus-visible:outline-none aria-invalid:border-danger";

export const FORM_TEXTAREA_CLASS = "h-50 resize-y py-4";

/** 컨트롤에 펼쳐 넣는 속성 */
export interface FormFieldControlProps {
  id: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
}

export interface FormFieldProps {
  label: string;
  required?: boolean;
  /** 오류 문구. 있으면 컨트롤 아래에 표시하고 컨트롤을 오류 상태로 만듭니다. */
  error?: string;
  className?: string;
  children: (field: FormFieldControlProps) => ReactNode;
}

export function FormField({ label, required, error, className, children }: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-label-m text-primary">
        {label}
        {required && (
          <span aria-hidden className="text-accent">
            {" "}
            *
          </span>
        )}
      </label>
      {children(error ? { id, "aria-invalid": true, "aria-describedby": errorId } : { id })}
      {error && <FormError id={errorId}>{error}</FormError>}
    </div>
  );
}

/** 오류 문구 한 줄 (FormField 밖 체크박스 등에서도 씁니다) */
export function FormError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="text-caption text-danger">
      {children}
    </p>
  );
}

export interface FormSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  /** 아무것도 고르지 않았을 때 보이는 안내 문구 (값 "") */
  placeholder: string;
  /** true면 안내 문구 항목도 고를 수 있습니다(예: 담당자 '미지정'). 기본은 고를 수 없음 */
  allowEmpty?: boolean;
  options: readonly { id: string; label: string }[];
}

/** Figma Form Field Type=Select — 기본 select에 화살표(expand_more)만 바꿔 그립니다. */
export function FormSelect({ placeholder, allowEmpty, options, className, defaultValue = "", ...rest }: FormSelectProps) {
  return (
    <div className="relative">
      <select
        defaultValue={defaultValue}
        className={cn(
          FORM_CONTROL_CLASS,
          // 안내 문구(값 "")가 선택된 동안은 placeholder처럼 흐리게 보입니다.
          "cursor-pointer appearance-none pr-12",
          !allowEmpty && "has-[option[value='']:checked]:text-tertiary",
          className,
        )}
        {...rest}
      >
        <option value="" disabled={!allowEmpty}>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      <Icon
        name="expand_more"
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-primary"
      />
    </div>
  );
}
