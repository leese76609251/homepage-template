import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { InquiryDeleteButton } from "@/components/admin/inquiries/InquiryDeleteButton";
import { InquiryManageForm } from "@/components/admin/inquiries/InquiryManageForm";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/common/Button";
import { getInquiryStatus, getInquiryTypeLabel } from "@/constants/inquiry";
import { ADMIN_ROUTES } from "@/constants/routes";
import { getInquiryDetail, getInquiryLocaleName } from "@/lib/admin/inquiries";
import { requireAdmin } from "@/lib/admin/session";
import { cn } from "@/lib/cn";
import { formatKstDateTime } from "@/lib/date";

export const metadata: Metadata = { title: "문의 상세" };

/**
 * 문의 상세 — Figma '관리자 - 문의 상세'
 * 왼쪽: 문의자 정보 · 문의 내용 / 오른쪽: 처리 관리 · 처리 이력 (lg 미만은 위아래로 쌓임)
 * 상세에서만 연락처 전체를 보여 줍니다. 첨부파일은 문의 폼에 파일 올리기가 생기면 추가합니다.
 */
export default async function AdminInquiryDetailPage({ params }: PageProps<"/admin/inquiries/[id]">) {
  await requireAdmin();
  const { id: rawId } = await params;
  const id = /^\d+$/.test(rawId) ? Number(rawId) : NaN;
  const detail = Number.isSafeInteger(id) ? await getInquiryDetail(id) : null;
  if (!detail) notFound();

  const { inquiry, events } = detail;
  const status = getInquiryStatus(inquiry.status);
  const receivedAt = formatKstDateTime(inquiry.created_at);
  const localeName = getInquiryLocaleName(inquiry.locale);
  const mailto = `mailto:${inquiry.email}?subject=${encodeURIComponent(`Re: ${inquiry.title}`)}`;

  const infoRows: { label: string; value: ReactNode }[] = [
    { label: "문의 유형", value: getInquiryTypeLabel(inquiry.type) },
    { label: "접수 언어", value: `${localeName} 홈페이지` },
    { label: "회사명", value: inquiry.company ?? "-" },
    { label: "담당자", value: inquiry.name },
    {
      label: "연락처",
      value: (
        <a href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`} className="hover:text-primary hover:underline">
          {inquiry.phone}
        </a>
      ),
    },
    {
      label: "이메일",
      value: (
        <a href={`mailto:${inquiry.email}`} className="hover:text-primary hover:underline">
          {inquiry.email}
        </a>
      ),
    },
    // 동의하지 않으면 접수되지 않으므로, 저장된 문의는 접수 시각에 동의한 것입니다.
    { label: "개인정보 수집·이용", value: `동의 (${receivedAt})` },
  ];

  const timeline = [
    ...events.map((event) => ({ key: `e${event.id}`, at: event.created_at, message: event.message })),
    { key: "received", at: inquiry.created_at, message: `문의 접수 (${localeName} 홈페이지 문의하기)` },
  ];

  return (
    <main id="main" className="flex flex-col gap-6 p-4 sm:p-6 md:gap-8 lg:p-12">
      <AdminPageHeader
        breadcrumb={["관리자", "문의 관리", "문의 상세"]}
        title={inquiry.title}
        badge={<StatusBadge {...status} />}
        description={`접수번호 #${inquiry.id} · ${receivedAt} 접수`}
        actions={
          <>
            <Button href={ADMIN_ROUTES.inquiries} variant="outline" size="medium" icon={null}>
              목록으로
            </Button>
            <InquiryDeleteButton id={inquiry.id} />
            <Button href={mailto} variant="accent" size="medium" icon="mail">
              이메일로 답변
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Detail Card */}
        <div className="flex min-w-0 flex-1 flex-col gap-8 rounded-2xl bg-default p-5 md:p-8">
          <section aria-labelledby="inquiry-info-title" className="flex flex-col gap-3">
            <h2 id="inquiry-info-title" className="text-title-2 text-primary">
              문의자 정보
            </h2>
            <dl>
              {infoRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 border-b border-default py-4 md:flex-row md:gap-8 md:py-6"
                >
                  <dt className="shrink-0 text-label-m text-primary md:w-50 md:text-label-l">{row.label}</dt>
                  <dd className="min-w-0 flex-1 text-body-m wrap-anywhere text-secondary">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="inquiry-message-title" className="flex flex-col gap-3">
            <h2 id="inquiry-message-title" className="text-title-2 text-primary">
              문의 내용
            </h2>
            <p className="rounded-lg bg-subtle p-5 text-body-m whitespace-pre-wrap wrap-anywhere text-primary md:p-6">
              {inquiry.message}
            </p>
          </section>
        </div>

        {/* Side */}
        <div className="flex flex-col gap-6 lg:w-100 lg:shrink-0">
          <section aria-labelledby="inquiry-manage-title" className="flex flex-col gap-4 rounded-2xl bg-default p-5 md:p-6">
            <h2 id="inquiry-manage-title" className="text-title-2 text-primary">
              처리 관리
            </h2>
            <InquiryManageForm
              id={inquiry.id}
              status={status.id}
              manager={inquiry.manager}
              memo={inquiry.memo}
            />
          </section>

          <section aria-labelledby="inquiry-history-title" className="flex flex-col gap-4 rounded-2xl bg-default p-5 md:p-6">
            <h2 id="inquiry-history-title" className="text-title-2 text-primary">
              처리 이력
            </h2>
            <ol className="flex flex-col gap-4">
              {timeline.map((item, index) => (
                <li
                  key={item.key}
                  className={cn(
                    "flex flex-col gap-1 border-l-2 pl-4",
                    index === 0 ? "border-accent-500" : "border-default",
                  )}
                >
                  <time dateTime={item.at} className="text-caption text-tertiary">
                    {formatKstDateTime(item.at)}
                  </time>
                  <p className="text-body-s text-primary">{item.message}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </main>
  );
}
