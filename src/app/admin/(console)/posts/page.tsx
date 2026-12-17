import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStats } from "@/components/admin/AdminStats";
import { PostTable } from "@/components/admin/posts/PostTable";
import { PostToolbar, postListHref } from "@/components/admin/posts/PostToolbar";
import { Button } from "@/components/common/Button";
import { Pagination } from "@/components/user/Pagination";
import { isNewsCategory } from "@/constants/news";
import { ADMIN_ROUTES } from "@/constants/routes";
import { POST_PAGE_SIZE, getPostList, getPostStats } from "@/lib/admin/posts";
import { requireAdmin } from "@/lib/admin/session";

export const metadata: Metadata = { title: "게시물 관리" };

/**
 * 게시물 관리 — Figma '관리자 - 게시물 관리'
 * ?category=notice|press|story  &q=제목 검색어  &page=2  (작성일 최신순, 10개씩)
 * 임시저장 글도 목록에 보입니다(홈페이지에는 노출되지 않음).
 * ?saved=published: 작성·수정 화면에서 게시한 직후 결과 문구를 보여 줍니다.
 */
export default async function AdminPostsPage({ searchParams }: PageProps<"/admin/posts">) {
  await requireAdmin();
  const params = await searchParams;
  const category = isNewsCategory(params.category) ? params.category : undefined;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 50) : "";
  const requestedPage = Number(params.page);

  const [stats, list] = await Promise.all([
    getPostStats(),
    getPostList({ category, query, page: Number.isInteger(requestedPage) ? requestedPage : 1 }),
  ]);

  return (
    <main id="main" className="flex flex-col gap-6 p-4 sm:p-6 md:gap-8 lg:p-12">
      <AdminPageHeader
        breadcrumb={["관리자", "게시물 관리"]}
        title="게시물 관리"
        description="홈페이지 뉴스 메뉴에 노출되는 공지사항, 보도자료, LEESE STORY를 등록하고 관리합니다."
        actions={
          <>
            <Button href={ADMIN_ROUTES.postNew} variant="accent" size="medium" icon="add">
              새 게시물 작성
            </Button>
            {params.saved === "published" && (
              <p role="status" className="basis-full text-caption text-secondary md:text-right">
                게시했습니다.
              </p>
            )}
          </>
        }
      />

      <AdminStats
        items={[
          { label: "전체 게시물", value: stats.all },
          { label: "게시 중", value: stats.published },
          { label: "임시저장", value: stats.draft },
          { label: "이번 달 조회수", value: stats.monthViews, unit: "회" },
        ]}
      />

      <section aria-label="게시물 목록" className="overflow-hidden rounded-2xl bg-default">
        <PostToolbar category={category} query={query} counts={stats} />
        <PostTable
          key={`${category}-${query}-${list.page}`}
          items={list.items}
          total={list.total}
          pageSize={POST_PAGE_SIZE}
          emptyText={query ? `‘${query}’에 대한 검색 결과가 없습니다.` : "등록된 게시물이 없습니다."}
          pagination={
            <Pagination
              page={list.page}
              totalPages={list.totalPages}
              getHref={(page) => postListHref({ category, query, page })}
            />
          }
        />
      </section>
    </main>
  );
}
