"use client";

/**
 * 문의 상세 '삭제' 버튼 — 확인 창을 거쳐 삭제하고 문의 목록으로 이동합니다.
 *   <InquiryDeleteButton id={48} />
 */
import { useState, useTransition } from "react";
import { deleteInquiry } from "@/app/admin/(console)/inquiries/actions";
import { Button } from "@/components/common/Button";

export function InquiryDeleteButton({ id }: { id: number }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const handleClick = () => {
    if (!window.confirm("이 문의를 삭제할까요?\n삭제한 문의와 처리 이력은 되돌릴 수 없습니다.")) return;
    startTransition(async () => {
      const result = await deleteInquiry(id);
      if (result?.error) setError(result.error);
    });
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="medium"
        icon={null}
        disabled={pending}
        onClick={handleClick}
        className="disabled:opacity-60"
      >
        {pending ? "삭제 중…" : "삭제"}
      </Button>
      {error && (
        <p role="alert" className="basis-full text-caption text-danger md:text-right">
          {error}
        </p>
      )}
    </>
  );
}
