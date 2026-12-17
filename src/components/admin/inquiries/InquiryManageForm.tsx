"use client";

/**
 * 문의 처리 관리 — Figma '관리자 - 문의 상세' > Manage Card (처리 상태 / 담당자 / 관리자 메모 / 저장)
 *
 *   <InquiryManageForm id={48} status="new" manager={null} memo={null} />
 *
 * - 저장하면 바뀐 항목만 반영하고 처리 이력에 자동으로 남깁니다(saveInquiryManagement).
 * - 상세 화면을 여는 것만으로는 상태가 바뀌지 않습니다. 관리자가 직접 바꾸고 저장해야 합니다.
 * - 담당자 목록은 constants/inquiry.ts의 INQUIRY_MANAGERS. 목록에서 빠진 기존 담당자도 그대로 보이게 둡니다.
 */
import { useActionState } from "react";
import { saveInquiryManagement, type InquiryManageState } from "@/app/admin/(console)/inquiries/actions";
import { Button } from "@/components/common/Button";
import { FORM_CONTROL_CLASS, FORM_TEXTAREA_CLASS, FormField, FormSelect } from "@/components/common/form/FormField";
import { INQUIRY_MANAGERS, INQUIRY_MEMO_MAX, INQUIRY_STATUSES, type InquiryStatusId } from "@/constants/inquiry";
import { cn } from "@/lib/cn";

export interface InquiryManageFormProps {
  id: number;
  status: InquiryStatusId;
  manager: string | null;
  memo: string | null;
}

const INITIAL_STATE: InquiryManageState = { status: "idle" };

export function InquiryManageForm({ id, status, manager, memo }: InquiryManageFormProps) {
  const [state, formAction, pending] = useActionState(saveInquiryManagement.bind(null, id), INITIAL_STATE);

  const managers: string[] = [...INQUIRY_MANAGERS];
  if (manager && !managers.includes(manager)) managers.unshift(manager);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="currentManager" value={manager ?? ""} />
      {/* 저장 후 서버 값이 바뀌면 key로 다시 그려 새 기본값을 보여 줍니다(select는 기본값 변경이 반영되지 않음). */}
      <FormField label="처리 상태">
        {(field) => (
          <FormSelect
            {...field}
            key={status}
            name="status"
            defaultValue={status}
            placeholder="처리 상태를 선택하세요"
            options={INQUIRY_STATUSES}
          />
        )}
      </FormField>
      <FormField label="담당자">
        {(field) => (
          <FormSelect
            {...field}
            key={manager ?? ""}
            name="manager"
            defaultValue={manager ?? ""}
            allowEmpty
            placeholder="미지정"
            options={managers.map((name) => ({ id: name, label: name }))}
          />
        )}
      </FormField>
      <FormField label="관리자 메모">
        {(field) => (
          <textarea
            {...field}
            key={memo ?? ""}
            name="memo"
            defaultValue={memo ?? ""}
            maxLength={INQUIRY_MEMO_MAX}
            placeholder="내부 공유용 메모를 입력하세요. 고객에게는 노출되지 않습니다."
            className={cn(FORM_CONTROL_CLASS, FORM_TEXTAREA_CLASS, "h-40 md:h-50")}
          />
        )}
      </FormField>
      <Button type="submit" size="medium" icon={null} disabled={pending} className="w-full disabled:opacity-60">
        {pending ? "저장 중…" : "저장"}
      </Button>
      <p
        role="status"
        className={cn("text-center text-caption", state.status === "error" ? "text-danger" : "text-secondary")}
      >
        {state.message}
      </p>
    </form>
  );
}
