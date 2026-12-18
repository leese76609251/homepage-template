/**
 * 게시물 목록 위 도구줄 — 분류 탭 + 제목 검색 (공용 AdminListToolbar 사용)
 *
 * - 조건은 주소(?category=press&q=ESG&page=2)로 유지합니다. 탭을 바꾸면 검색어는 유지하고 1페이지로 돌아갑니다.
 * - 탭 건수는 임시저장 글을 포함한 분류별 전체 건수입니다(검색어와 무관).
 */
import { AdminListToolbar } from "@/components/admin/AdminListToolbar";
import { NEWS_CATEGORIES, type NewsCategoryId } from "@/constants/news";
import { ADMIN_ROUTES } from "@/constants/routes";

export interface PostListQuery {
  category?: NewsCategoryId;
  query?: string;
  page?: number;
}

/** 목록 주소. 기본값(전체·검색 없음·1페이지)은 주소에서 뺍니다. */
export function postListHref({ category, query, page }: PostListQuery) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (query) params.set("q", query);
  if (page && page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `${ADMIN_ROUTES.posts}?${search}` : ADMIN_ROUTES.posts;
}

export interface PostToolbarProps {
  category?: NewsCategoryId;
  query?: string;
  counts: { all: number; byCategory: Record<NewsCategoryId, number> };
}

export function PostToolbar({ category, query, counts }: PostToolbarProps) {
  const tabs = [{ id: undefined, label: "전체" }, ...NEWS_CATEGORIES.map((c) => ({ id: c.id, label: c.label.ko }))].map((tab) => ({
    label: tab.label,
    count: tab.id ? counts.byCategory[tab.id] : counts.all,
    href: postListHref({ category: tab.id, query }),
    active: tab.id === category,
  }));

  return (
    <AdminListToolbar
      tabsLabel="분류"
      tabs={tabs}
      search={{
        id: "post-search",
        label: "게시물 제목 검색어",
        placeholder: "제목으로 검색",
        action: ADMIN_ROUTES.posts,
        query,
        hidden: { category },
      }}
    />
  );
}
