/**
 * 문의 CSV 내보내기 — GET /admin/inquiries/export?status=new&q=물류
 * 목록과 같은 필터(상태·검색어)를 적용해 전체 항목(전체 연락처 포함)을 내려받습니다.
 * 엑셀에서 한글이 깨지지 않도록 UTF-8 BOM을 붙입니다.
 */
import { getInquiryStatus, getInquiryTypeLabel, isInquiryStatus } from "@/constants/inquiry";
import { getInquiriesForExport, getInquiryLocaleName } from "@/lib/admin/inquiries";
import { formatKstDateTime } from "@/lib/date";

const COLUMNS = ["번호", "접수일시", "접수 언어", "상태", "문의 유형", "회사명", "담당자", "연락처", "이메일", "제목", "문의 내용"];

/** 셀 값 처리: 따옴표 감싸기 + 수식으로 실행되지 않게 =, +, -, @ 로 시작하면 ' 를 붙입니다. */
function cell(value: string | number | null): string {
  let text = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const query = searchParams.get("q")?.trim() || undefined;

  const rows = await getInquiriesForExport({ status: isInquiryStatus(status) ? status : undefined, query });

  const lines = [
    COLUMNS.map(cell).join(","),
    ...rows.map((row) =>
      [
        row.id,
        formatKstDateTime(row.created_at),
        getInquiryLocaleName(row.locale),
        getInquiryStatus(row.status).label,
        getInquiryTypeLabel(row.type),
        row.company,
        row.name,
        row.phone,
        row.email,
        row.title,
        row.message,
      ]
        .map(cell)
        .join(","),
    ),
  ];

  const today = formatKstDateTime(new Date().toISOString()).slice(0, 10).replace(/\./g, "");
  return new Response(`﻿${lines.join("\r\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="inquiries-${today}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
