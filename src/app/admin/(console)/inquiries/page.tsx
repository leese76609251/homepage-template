import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStats } from "@/components/admin/AdminStats";
import { InquiryTable } from "@/components/admin/inquiries/InquiryTable";
import { InquiryToolbar, inquiryListHref } from "@/components/admin/inquiries/InquiryToolbar";
import { Button } from "@/components/common/Button";
import { Pagination } from "@/components/user/Pagination";
import { isInquiryStatus } from "@/constants/inquiry";
import { ADMIN_ROUTES } from "@/constants/routes";
import { getInquiryCounts, getInquiryList, INQUIRY_PAGE_SIZE } from "@/lib/admin/inquiries";
import { requireAdmin } from "@/lib/admin/session";

export const metadata: Metadata = { title: "문의 관리" };

/**
 * 문의 관리 — Figma '관리자 - 문의 관리'
 * ?status=new|in_progress|done  &q=검색어  &page=2  (접수일 최신순, 10개씩)
 */
export default async function AdminInquiriesPage({ searchParams }: PageProps<"/admin/inquiries">) {
  await requireAdmin();
  const params = await searchParams;
  const status = isInquiryStatus(params.status) ? params.status : undefined;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 50) : "";
  const requestedPage = Number(params.page);

  const [counts, list] = await Promise.all([
    getInquiryCounts(),
    getInquiryList({ status, query, page: Number.isInteger(requestedPage) ? requestedPage : 1 }),
  ]);

  return (
    <main id="main" className="flex flex-col gap-6 p-4 sm:p-6 md:gap-8 lg:p-12">
      <AdminPageHeader
        breadcrumb={["관리자", "문의 관리"]}
        title="문의 관리"
        description="홈페이지 문의하기로 접수된 고객 문의를 확인하고 처리 상태를 관리합니다."
        actions={
          <Button
            href={inquiryListHref({ status, query }, `${ADMIN_ROUTES.inquiries}/export`)}
            download
            variant="outline"
            size="medium"
            icon="file_download"
          >
            CSV 내보내기
          </Button>
        }
      />

      <AdminStats
        items={[
          { label: "전체 문의", value: counts.all },
          { label: "미확인", value: counts.new },
          { label: "처리중", value: counts.in_progress },
          { label: "답변완료", value: counts.done },
        ]}
      />

      <section aria-label="문의 목록" className="overflow-hidden rounded-2xl bg-default">
        <InquiryToolbar status={status} query={query} counts={counts} />
        <InquiryTable
          key={`${status}-${query}-${list.page}`}
          items={list.items}
          total={list.total}
          pageSize={INQUIRY_PAGE_SIZE}
          emptyText={query ? `‘${query}’에 대한 검색 결과가 없습니다.` : "접수된 문의가 없습니다."}
          pagination={
            <Pagination
              page={list.page}
              totalPages={list.totalPages}
              getHref={(page) => inquiryListHref({ status, query, page })}
            />
          }
        />
      </section>
    </main>
  );
}
