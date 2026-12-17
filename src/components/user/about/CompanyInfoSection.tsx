/**
 * 회사소개 > Company Info — 회사 개요 표 (Figma 'Info Row' 세로 나열)
 * 값은 constants/company.ts에서 가져옵니다. 항목을 바꾸려면 INFO_ROWS를 수정합니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { COMPANY } from "@/constants/company";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const INFO_ROWS = [
  { label: "회사명", value: `${COMPANY.name} / ${COMPANY.nameEn}` },
  { label: "대표이사", value: COMPANY.ceo },
  { label: "설립일", value: COMPANY.foundedAt },
  { label: "임직원 수", value: COMPANY.employees },
  { label: "사업 분야", value: COMPANY.businessAreas },
  { label: "본사", value: COMPANY.address },
  { label: "대표전화", value: COMPANY.tel },
] as const;

export function CompanyInfoSection() {
  return (
    <MotionScope
      aria-labelledby="company-info-title"
      className="grid-layout items-start gap-y-10 bg-subtle px-gutter py-section"
    >
      <Reveal order={1} className="col-span-full lg:col-span-4">
        <SectionTitle id="company-info-title" eyebrow="COMPANY" title="회사 개요" />
      </Reveal>

      <Reveal as="dl" preset="group" order={2} className="col-span-full grid grid-cols-subgrid border-t border-strong lg:col-span-7 lg:col-start-6">
        {INFO_ROWS.map((row) => (
          <RevealItem key={row.label} className="col-span-full grid grid-cols-subgrid border-b border-default py-5 md:py-6">
            <dt className="col-span-1 text-label-m text-primary md:col-span-2 md:text-label-l">{row.label}</dt>
            <dd className="col-span-3 text-body-s text-secondary md:col-span-6 md:text-body-m lg:col-span-5">{row.value}</dd>
          </RevealItem>
        ))}
      </Reveal>
    </MotionScope>
  );
}
