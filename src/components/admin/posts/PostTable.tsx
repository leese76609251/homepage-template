"use client";

/**
 * 게시물 목록 표 — Figma 'Post Row' (Header/Default) + 'Table Card > Footer'
 *
 *   <PostTable key={listKey} items={…} total={24} pageSize={10} emptyText="…" pagination={<Pagination … />} />
 *
 * - 행(제목) 어디를 눌러도 수정 화면으로 이동합니다. 체크박스·관리 버튼은 그 위에 따로 눌립니다.
 * - 삭제(행의 휴지통) / 선택 삭제: 확인 창을 거쳐 삭제합니다.
 * - 임시저장 글은 조회수 대신 '-'를 보여 줍니다(홈페이지에 노출되지 않음).
 * - 언어: 작성한 언어 버전을 한 글자로 보여 줍니다(한 = 한국어, 영 = 영어). 영어 버전이 있는 글만 영어 뉴스에 보입니다.
 *   스크린리더에는 전체 이름(한국어, 영어)을 읽어 줍니다.
 * - 화면이 좁으면 표만 가로로 스크롤됩니다.
 */
import Link from "next/link";
import { useState, useTransition, type ReactNode } from "react";
import { deletePosts } from "@/app/admin/(console)/posts/actions";
import { AdminTableFooter } from "@/components/admin/AdminTableFooter";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useTableSelection } from "@/components/admin/useTableSelection";
import { IconButton } from "@/components/common/IconButton";
import { CheckboxBox } from "@/components/common/form/Checkbox";
import { LOCALE_NAMES, LOCALE_SHORT_NAMES } from "@/constants/locales";
import { NEWS_STATUSES, formatNewsDate, getCategoryLabel } from "@/constants/news";
import { ADMIN_ROUTES } from "@/constants/routes";
import type { PostListItem } from "@/lib/admin/posts";
import { cn } from "@/lib/cn";

export interface PostTableProps {
  items: PostListItem[];
  total: number;
  pageSize: number;
  emptyText: string;
  pagination: ReactNode;
}

const th = "px-3 py-2 text-label-s text-secondary";
const td = "px-3 py-2";

export function PostTable({ items, total, pageSize, emptyText, pagination }: PostTableProps) {
  const { selected, allRef, allChecked, isSelected, toggle, toggleAll, clear } = useTableSelection(
    items.map((item) => item.id),
  );
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const remove = (ids: number[], confirmText: string) => {
    if (!window.confirm(`${confirmText}\n삭제한 게시물과 첨부파일은 되돌릴 수 없습니다.`)) return;
    startTransition(async () => {
      const result = await deletePosts(ids);
      if ("error" in result) {
        setMessage(result.error);
        return;
      }
      setMessage(`게시물 ${result.deleted}건을 삭제했습니다.`);
      clear(ids);
    });
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1060px] table-fixed text-left">
          <caption className="sr-only">게시물 목록 (행을 누르면 수정 화면으로 이동)</caption>
          <thead className="border-b border-default bg-subtle">
            <tr className="h-14">
              <th scope="col" className="w-14 py-2 pr-3 pl-6">
                <CheckboxBox
                  ref={allRef}
                  aria-label="이 페이지 게시물 전체 선택"
                  checked={allChecked}
                  disabled={items.length === 0}
                  onChange={toggleAll}
                />
              </th>
              <th scope="col" className={cn(th, "w-22")}>번호</th>
              <th scope="col" className={cn(th, "w-16")}>언어</th>
              <th scope="col" className={cn(th, "w-36")}>분류</th>
              <th scope="col" className={th}>제목</th>
              <th scope="col" className={cn(th, "w-36")}>작성일</th>
              <th scope="col" className={cn(th, "w-26")}>조회수</th>
              <th scope="col" className={cn(th, "w-31")}>상태</th>
              <th scope="col" className={cn(th, "w-29 pr-6")}>관리</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const checked = isSelected(item.id);
              const status = NEWS_STATUSES.find((s) => s.id === item.status) ?? NEWS_STATUSES[1];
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
                      aria-label={`${item.id}번 게시물 선택`}
                      checked={checked}
                      onChange={() => toggle(item.id)}
                    />
                  </td>
                  <td className={cn(td, "text-caption text-tertiary")}>{item.id}</td>
                  <td className={cn(td, "text-caption text-secondary")}>
                    <span aria-hidden>{item.locales.map((locale) => LOCALE_SHORT_NAMES[locale]).join(" ")}</span>
                    <span className="sr-only">{item.locales.map((locale) => LOCALE_NAMES[locale]).join(", ")}</span>
                  </td>
                  <td className={cn(td, "truncate text-label-s text-accent")}>{getCategoryLabel(item.category)}</td>
                  <td className={cn(td, "truncate text-body-s text-primary")}>
                    <Link
                      href={ADMIN_ROUTES.postEdit(item.id)}
                      className="outline-none after:absolute after:inset-0 focus-visible:underline"
                    >
                      {item.title}
                    </Link>
                  </td>
                  <td className={cn(td, "text-caption text-secondary")}>
                    <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
                  </td>
                  <td className={cn(td, "text-caption text-secondary")}>
                    {item.status === "published" ? item.views.toLocaleString("ko-KR") : "-"}
                  </td>
                  <td className={td}>
                    <StatusBadge tone={status.tone} label={status.label} />
                  </td>
                  <td className="relative z-10 py-2 pr-6 pl-3">
                    <div className="flex gap-2">
                      <IconButton icon="edit" label={`${item.id}번 게시물 수정`} href={ADMIN_ROUTES.postEdit(item.id)} />
                      <IconButton
                        icon="delete"
                        label={`${item.id}번 게시물 삭제`}
                        disabled={pending}
                        onClick={() => remove([item.id], `‘${item.title}’ 게시물을 삭제할까요?`)}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
            {items.length === 0 && (
              <tr>
                <td colSpan={9} className="px-6 py-20 text-center text-body-s text-tertiary">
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
        onDelete={() => remove(selected, `선택한 게시물 ${selected.length}건을 삭제할까요?`)}
        message={message}
        pagination={pagination}
        total={total}
        pageSize={pageSize}
      />
    </>
  );
}
