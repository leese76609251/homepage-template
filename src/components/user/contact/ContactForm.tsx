"use client";

/**
 * 문의 폼 — Figma '문의하기' > Inquiry > Form
 * (문의 유형 / 회사명·담당자명 / 연락처·이메일 / 제목 / 문의 내용 / 개인정보 동의 / 문의 접수하기)
 *
 * - 제출하면 서버 액션(app/(user)/[lang]/(site)/contact/actions.ts)이 입력값을 검사하고 D1에 저장합니다.
 * - 브라우저 기본 검사 말풍선 대신(noValidate) 서버 검사 결과를 각 칸 아래에 표시하고, 첫 오류 칸으로 포커스를 옮깁니다.
 *   required 속성은 스크린 리더의 '필수' 안내를 위해 그대로 둡니다.
 * - 접수에 성공하면 폼 대신 완료 안내가 보이고, '새 문의 작성'으로 빈 폼을 다시 엽니다.
 * - 문구는 messages의 contact.form을 text로 받고, 문의 유형 이름은 constants/inquiry.ts에서 지금 언어로 고릅니다.
 * - 필드 name은 저장 항목 이름과 같습니다: type, company, name, phone, email, title, message, agree
 *   숨은 칸 locale: 지금 언어. 서버가 이 언어로 오류 문구를 돌려주고 접수 언어로 저장합니다.
 */
import { useActionState, useEffect, useRef, useState } from "react";
import { submitInquiry, type InquiryFormState } from "@/app/(user)/[lang]/(site)/contact/actions";
import { Button } from "@/components/common/Button";
import { Checkbox } from "@/components/common/form/Checkbox";
import { FORM_CONTROL_CLASS, FORM_TEXTAREA_CLASS, FormField, FormSelect } from "@/components/common/form/FormField";
import { Icon } from "@/components/common/Icon";
import { INQUIRY_TYPES } from "@/constants/inquiry";
import { cn } from "@/lib/cn";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { INQUIRY_LIMITS } from "@/lib/inquiry";
import type { Messages } from "@/messages";

type ContactFormText = Messages["contact"]["form"];

export function ContactForm({ text }: { text: ContactFormText }) {
  // '새 문의 작성'을 누르면 key를 바꿔 폼 상태를 처음부터 다시 시작합니다.
  const [round, setRound] = useState(0);
  return <InquiryForm key={round} text={text} onReset={() => setRound((n) => n + 1)} />;
}

const INITIAL_STATE: InquiryFormState = { status: "idle" };

function InquiryForm({ text, onReset }: { text: ContactFormText; onReset: () => void }) {
  const locale = useLocale();
  const { fields } = text;
  const [state, formAction, pending] = useActionState(submitInquiry, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : {};

  // 결과가 나오면 포커스를 옮깁니다: 오류 → 첫 오류 칸, 성공 → 완료 안내 제목
  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    } else if (state.status === "success") {
      doneRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center gap-6 rounded-2xl bg-subtle px-6 py-16 text-center md:py-20">
        <span className="flex size-14 items-center justify-center rounded-full bg-inverse text-inverse">
          <Icon name="check" className="size-7" />
        </span>
        <div className="flex flex-col gap-2">
          <h3 ref={doneRef} tabIndex={-1} className="text-title-2 text-primary outline-none md:text-title-1">
            {text.done.title}
          </h3>
          <p className="text-body-m text-secondary">{text.done.description}</p>
        </div>
        <Button type="button" variant="outline" size="medium" mobileSize="small" icon="add" onClick={onReset}>
          {text.done.again}
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} noValidate className="flex flex-col gap-6 md:gap-8">
      {/* 스팸 방지용 함정 칸: 화면·스크린 리더·탭 이동에서 모두 숨깁니다. 값이 들어오면 서버가 저장하지 않습니다. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <input type="hidden" name="locale" value={locale} />

      <FormField label={fields.type.label} required error={errors.type}>
        {(field) => (
          <FormSelect
            {...field}
            // select는 다시 그려도 기본값 변경이 반영되지 않아, 돌려받은 값이 바뀌면 새로 그립니다.
            key={values.type ?? ""}
            name="type"
            required
            defaultValue={values.type}
            placeholder={fields.type.placeholder}
            options={INQUIRY_TYPES.map(({ id, label }) => ({ id, label: label[locale] }))}
          />
        )}
      </FormField>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField label={fields.company.label} error={errors.company}>
          {(field) => (
            <input
              {...field}
              name="company"
              defaultValue={values.company}
              autoComplete="organization"
              maxLength={INQUIRY_LIMITS.company}
              placeholder={fields.company.placeholder}
              className={FORM_CONTROL_CLASS}
            />
          )}
        </FormField>
        <FormField label={fields.name.label} required error={errors.name}>
          {(field) => (
            <input
              {...field}
              name="name"
              required
              defaultValue={values.name}
              autoComplete="name"
              maxLength={INQUIRY_LIMITS.name}
              placeholder={fields.name.placeholder}
              className={FORM_CONTROL_CLASS}
            />
          )}
        </FormField>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField label={fields.phone.label} required error={errors.phone}>
          {(field) => (
            <input
              {...field}
              name="phone"
              type="tel"
              required
              defaultValue={values.phone}
              autoComplete="tel"
              inputMode="tel"
              maxLength={INQUIRY_LIMITS.phone}
              placeholder={fields.phone.placeholder}
              className={FORM_CONTROL_CLASS}
            />
          )}
        </FormField>
        <FormField label={fields.email.label} required error={errors.email}>
          {(field) => (
            <input
              {...field}
              name="email"
              type="email"
              required
              defaultValue={values.email}
              autoComplete="email"
              maxLength={INQUIRY_LIMITS.email}
              placeholder={fields.email.placeholder}
              className={FORM_CONTROL_CLASS}
            />
          )}
        </FormField>
      </div>

      <FormField label={fields.title.label} required error={errors.title}>
        {(field) => (
          <input
            {...field}
            name="title"
            required
            defaultValue={values.title}
            maxLength={INQUIRY_LIMITS.title}
            placeholder={fields.title.placeholder}
            className={FORM_CONTROL_CLASS}
          />
        )}
      </FormField>

      <FormField label={fields.message.label} required error={errors.message}>
        {(field) => (
          <textarea
            {...field}
            name="message"
            required
            defaultValue={values.message}
            maxLength={INQUIRY_LIMITS.message}
            placeholder={fields.message.placeholder}
            className={cn(FORM_CONTROL_CLASS, FORM_TEXTAREA_CLASS)}
          />
        )}
      </FormField>

      {/* Privacy: 수집 안내 + 동의 */}
      <div className="flex flex-col gap-4 rounded-lg bg-subtle p-5 md:p-6">
        <ul className="text-caption text-secondary">
          {text.privacy.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <Checkbox name="agree" required defaultChecked={values.agree === "on"} error={errors.agree}>
          {text.agree}
        </Checkbox>
      </div>

      <div className="flex flex-col items-center gap-4 pt-4">
        {state.status === "error" && state.message && (
          <p role="alert" className="text-center text-body-s text-danger">
            {state.message}
          </p>
        )}
        <Button
          type="submit"
          mobileSize="small"
          disabled={pending}
          icon={pending ? null : "arrow_forward"}
          className="disabled:opacity-60"
        >
          {pending ? text.submitting : text.submit}
        </Button>
      </div>
    </form>
  );
}
