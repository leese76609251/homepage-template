/**
 * 관리자 페이지 머리 — Figma 'Page Header' (경로 / 제목 / 설명 + 오른쪽 버튼)
 *
 *   <AdminPageHeader
 *     breadcrumb={["관리자", "문의 관리"]}
 *     title="문의 관리"
 *     description="홈페이지 문의하기로 접수된 …"
 *     actions={<Button …>CSV 내보내기</Button>}
 *   />
 *   badge: 제목 옆 상태 배지 등 (문의 상세)
 */
import type { ReactNode } from "react";

export interface AdminPageHeaderProps {
  breadcrumb: string[];
  title: string;
  description?: string;
  badge?: ReactNode;
  actions?: ReactNode;
}

export function AdminPageHeader({ breadcrumb, title, description, badge, actions }: AdminPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <p className="text-caption text-tertiary">{breadcrumb.join(" / ")}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="text-heading-4 wrap-anywhere text-primary">{title}</h1>
          {badge}
        </div>
        {description && <p className="text-body-s text-secondary">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2 md:justify-end">{actions}</div>}
    </header>
  );
}
