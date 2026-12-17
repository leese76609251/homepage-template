/**
 * 관리자 목록 위 도구줄 — Figma 'Table Card > Toolbar' (Filter Tab 묶음 + Search Field)
 * 문의 관리(상태 탭)·게시물 관리(분류 탭)가 함께 씁니다.
 *
 *   <AdminListToolbar
 *     tabsLabel="분류"
 *     tabs={[{ label: "전체", count: 24, href: "/admin/posts", active: true }, …]}
 *     search={{ id: "post-search", label: "게시물 제목 검색어", placeholder: "제목으로 검색",
 *               action: "/admin/posts", query, hidden: { category } }}
 *   />
 *
 * - 조건은 주소에 담깁니다. 탭 링크(href)는 부모가 만들고, 검색은 action 주소로 ?q= 를 보냅니다.
 * - hidden: 검색할 때 함께 보낼 현재 조건(탭 등). 값이 없으면 보내지 않습니다. 검색하면 1페이지로 돌아갑니다.
 */
import Form from "next/form";
import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { cn } from "@/lib/cn";

export interface AdminFilterTab {
  label: string;
  count: number;
  href: string;
  active: boolean;
}

export interface AdminListToolbarProps {
  /** 탭 묶음 이름 (스크린리더용) */
  tabsLabel: string;
  tabs: AdminFilterTab[];
  search: {
    id: string;
    /** 검색 입력 이름 (스크린리더용) */
    label: string;
    placeholder: string;
    action: string;
    query?: string;
    hidden?: Record<string, string | undefined>;
  };
}

export function AdminListToolbar({ tabsLabel, tabs, search }: AdminListToolbarProps) {
  const activeTab = tabs.find((tab) => tab.active)?.label;

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6 lg:flex-row lg:items-center lg:justify-between">
      <nav aria-label={tabsLabel}>
        <ul className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <li key={tab.label}>
              <Link
                href={tab.href}
                aria-current={tab.active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 text-label-s transition-colors duration-300",
                  tab.active
                    ? "border-transparent bg-inverse text-inverse"
                    : "border-default bg-default text-secondary hover:border-strong",
                )}
              >
                {tab.label}
                <span className={cn("text-caption", tab.active ? "text-inverse-secondary" : "text-tertiary")}>
                  {tab.count.toLocaleString("ko-KR")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Form
        // 탭·검색어가 바뀌면 입력칸을 주소 값으로 다시 채웁니다.
        key={`${activeTab}-${search.query}`}
        action={search.action}
        role="search"
        className="flex h-12 w-full items-center rounded-full border border-default pr-2 pl-6 transition-colors duration-300 focus-within:border-strong lg:w-90"
      >
        {Object.entries(search.hidden ?? {}).map(([name, value]) =>
          value ? <input key={name} type="hidden" name={name} value={value} /> : null,
        )}
        <label htmlFor={search.id} className="sr-only">
          {search.label}
        </label>
        <input
          id={search.id}
          type="search"
          name="q"
          defaultValue={search.query}
          placeholder={search.placeholder}
          className="min-w-0 flex-1 bg-transparent text-body-s text-primary outline-none placeholder:text-tertiary [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          aria-label="검색"
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-primary transition-colors duration-300 hover:bg-muted"
        >
          <Icon name="search" className="size-5" />
        </button>
      </Form>
    </div>
  );
}
