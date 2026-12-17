/**
 * 관리자 요약 지표 — Figma 'Admin Stat Card' 묶음 (목록 위)
 *
 *   <AdminStats items={[{ label: "전체 문의", value: 48 }, { label: "미확인", value: 3 }]} />
 *
 * - unit 기본값 "건". 모바일 2열 → lg 4열.
 */
export interface AdminStat {
  label: string;
  value: number;
  unit?: string;
}

export function AdminStats({ items }: { items: AdminStat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
      {items.map(({ label, value, unit = "건" }) => (
        <div key={label} className="flex flex-col gap-2 rounded-2xl bg-default p-5 md:p-6">
          <dt className="text-caption text-secondary">{label}</dt>
          <dd className="flex items-baseline gap-1">
            <span className="text-heading-4 text-primary">{value.toLocaleString("ko-KR")}</span>
            <span className="text-body-s text-secondary">{unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
