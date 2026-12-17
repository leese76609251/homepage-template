/**
 * 관리자 표 아래 — Figma 'Table Card > Footer' (선택 삭제 | 페이지네이션 | 총 n건 · 10개씩 보기)
 * 문의·게시물 목록 표(클라이언트 컴포넌트) 안에서 씁니다.
 *
 *   <AdminTableFooter selectedCount={2} pending={false} onDelete={…} message="…" pagination={<Pagination … />} total={48} pageSize={10} />
 */
import type { ReactNode } from "react";
import { Button } from "@/components/common/Button";

export interface AdminTableFooterProps {
  selectedCount: number;
  pending: boolean;
  onDelete: () => void;
  /** 삭제 결과 안내 (스크린리더에도 읽힘) */
  message: string;
  pagination: ReactNode;
  total: number;
  pageSize: number;
}

export function AdminTableFooter({
  selectedCount,
  pending,
  onDelete,
  message,
  pagination,
  total,
  pageSize,
}: AdminTableFooterProps) {
  return (
    <div className="flex flex-col items-center gap-4 p-4 md:p-6 lg:grid lg:grid-cols-[240px_1fr_240px]">
      <div className="flex items-center gap-3 lg:justify-self-start">
        <Button
          type="button"
          variant="outline"
          size="medium"
          icon={null}
          disabled={selectedCount === 0 || pending}
          onClick={onDelete}
          className="disabled:pointer-events-none disabled:opacity-40"
        >
          {pending ? "삭제 중…" : "선택 삭제"}
        </Button>
        <p role="status" className="text-caption text-secondary">
          {message}
        </p>
      </div>
      <div className="lg:justify-self-center">{pagination}</div>
      <p className="text-caption text-tertiary lg:justify-self-end">
        총 {total.toLocaleString("ko-KR")}건 · {pageSize}개씩 보기
      </p>
    </div>
  );
}
