/**
 * 문의 목록 위 도구줄 — 상태 탭 + 검색 (공용 AdminListToolbar 사용)
 *
 * - 탭·검색은 주소(?status=new&q=물류)로 유지합니다. 탭을 바꾸면 검색어는 유지하고 페이지는 1로 돌아갑니다.
 * - inquiryListHref()는 목록·페이지 번호·CSV 링크가 같은 규칙으로 주소를 만들도록 함께 씁니다.
 */
import { AdminListToolbar } from "@/components/admin/AdminListToolbar";
import { INQUIRY_STATUSES, type InquiryStatusId } from "@/constants/inquiry";
import { ADMIN_ROUTES } from "@/constants/routes";

export interface InquiryListQuery {
  status?: InquiryStatusId;
  query?: string;
  page?: number;
}

/** 목록 주소. 기본값(전체·검색 없음·1페이지)은 주소에서 뺍니다. base로 CSV 주소도 만듭니다. */
export function inquiryListHref({ status, query, page }: InquiryListQuery, base: string = ADMIN_ROUTES.inquiries) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (query) params.set("q", query);
  if (page && page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `${base}?${search}` : base;
}

export interface InquiryToolbarProps {
  status?: InquiryStatusId;
  query?: string;
  counts: Record<"all" | InquiryStatusId, number>;
}

export function InquiryToolbar({ status, query, counts }: InquiryToolbarProps) {
  const tabs = [{ id: undefined, label: "전체" }, ...INQUIRY_STATUSES].map((tab) => ({
    label: tab.label,
    count: counts[tab.id ?? "all"],
    href: inquiryListHref({ status: tab.id, query }),
    active: tab.id === status,
  }));

  return (
    <AdminListToolbar
      tabsLabel="처리 상태"
      tabs={tabs}
      search={{
        id: "inquiry-search",
        label: "문의 검색어",
        placeholder: "회사명·담당자·제목 검색",
        action: ADMIN_ROUTES.inquiries,
        query,
        hidden: { status },
      }}
    />
  );
}
