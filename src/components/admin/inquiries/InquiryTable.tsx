"use client";

/**
 * 문의 목록 표 — Figma 'Inquiry Row' (Header/Default) + 'Table Card > Footer'
 *
 *   <InquiryTable key={listKey} items={…} total={48} pageSize={10} emptyText="…" pagination={<Pagination … />} />
 *
 * - 행 어디를 눌러도 문의 상세로 이동합니다(제목 링크를 행 전체로 넓힘). 체크박스는 그 위에 따로 눌립니다.
 * - 선택 삭제: 체크한 행을 확인 창을 거쳐 삭제합니다. 목록이 바뀌면 부모가 key를 바꿔 선택을 비웁니다.
 * - 화면이 좁으면 표만 가로로 스크롤됩니다.
 * - 언어: 문의를 접수한 화면의 언어(한국어·영어)입니다. 답변 언어를 정할 때 참고합니다.
 */
import Link from "next/link";
import { useState, useTransition, type ReactNode } from "react";
import { deleteInquiries } from "@/app/admin/(console)/inquiries/actions";
import { AdminTableFooter } from "@/components/admin/AdminTableFooter";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useTableSelection } from "@/components/admin/useTableSelection";
import { CheckboxBox } from "@/components/common/form/Checkbox";
import { getInquiryStatus } from "@/constants/inquiry";
import { ADMIN_ROUTES } from "@/constants/routes";
import type { InquiryListItem } from "@/lib/admin/inquiries";
import { cn } from "@/lib/cn";

export interface InquiryTableProps {
  items: InquiryListItem[];
  total: number;
  pageSize: number;
  emptyText: string;
  pagination: ReactNode;
}

const th = "px-3 py-2 text-label-s text-secondary";
const td = "px-3 py-2";

export function InquiryTable({ items, total, pageSize, emptyText, pagination }: InquiryTableProps) {
  const { selected, allRef, allChecked, isSelected, toggle, toggleAll, clear } = useTableSelection(
    items.map((item) => item.id),
  );
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!window.confirm(`선택한 문의 ${selected.length}건을 삭제할까요?\n삭제한 문의는 되돌릴 수 없습니다.`)) return;
    startTransition(async () => {
      const result = await deleteInquiries(selected);
      if ("error" in result) {
        setMessage(result.error);
        return;
      }
      setMessage(`문의 ${result.deleted}건을 삭제했습니다.`);
      clear();
    });
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1380px] table-fixed text-left">
          <caption className="sr-only">문의 목록 (행을 누르면 상세로 이동)</caption>
          <thead className="border-b border-default bg-subtle">
            <tr className="h-14">
              <th scope="col" className="w-14 py-2 pr-3 pl-6">
                <CheckboxBox
                  ref={allRef}
                  aria-label="이 페이지 문의 전체 선택"
                  checked={allChecked}
                  disabled={items.length === 0}
                  onChange={toggleAll}
                />
              </th>
              <th scope="col" className={cn(th, "w-22")}>번호</th>
              <th scope="col" className={cn(th, "w-20")}>언어</th>
              <th scope="col" className={cn(th, "w-36")}>문의 유형</th>
              <th scope="col" className={cn(th, "w-51")}>회사명</th>
              <th scope="col" className={cn(th, "w-31")}>담당자</th>
              <th scope="col" className={cn(th, "w-41")}>연락처</th>
              <th scope="col" className={th}>문의 제목</th>
              <th scope="col" className={cn(th, "w-36")}>접수일</th>
              <th scope="col" className={cn(th, "w-34 pr-6")}>상태</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const checked = isSelected(item.id);
              return (
                <tr
                  key={item.id}
                  className={cn(
                    "relative h-14 border-b border-default transition-colors duration-300 hover:bg-subtle",
                    checked && "bg-subtle",
                  )}
                >
                  <td className="relative z-10 py-2 pr-3 pl-6">
                    <CheckboxBox
                      aria-label={`${item.id}번 문의 선택`}
                      checked={checked}
                      onChange={() => toggle(item.id)}
                    />
                  </td>
                  <td className={cn(td, "text-caption text-tertiary")}>{item.id}</td>
                  <td className={cn(td, "text-caption text-secondary")}>{item.localeName}</td>
                  <td className={cn(td, "truncate text-label-s text-accent")}>{item.typeLabel}</td>
                  <td className={cn(td, "truncate text-body-s text-primary")}>{item.company}</td>
                  <td className={cn(td, "truncate text-caption text-secondary")}>{item.name}</td>
                  <td className={cn(td, "text-caption text-secondary")}>{item.phone}</td>
                  <td className={cn(td, "truncate text-body-s text-primary")}>
                    <Link
                      href={ADMIN_ROUTES.inquiryDetail(item.id)}
                      className="outline-none after:absolute after:inset-0 focus-visible:underline"
                    >
                      {item.title}
                    </Link>
                  </td>
                  <td className={cn(td, "text-caption text-secondary")}>{item.date}</td>
                  <td className={cn(td, "pr-6")}>
                    <StatusBadge {...getInquiryStatus(item.status)} />
                  </td>
                </tr>
              );
            })}
            {items.length === 0 && (
              <tr>
                <td colSpan={10} className="px-6 py-20 text-center text-body-s text-tertiary">
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AdminTableFooter
        selectedCount={selected.length}
        pending={pending}
        onDelete={handleDelete}
        message={message}
        pagination={pagination}
        total={total}
        pageSize={pageSize}
      />
    </>
  );
}
