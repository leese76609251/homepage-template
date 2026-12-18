/**
 * 회사소개 > Company Info — 회사 개요 표 (Figma 'Info Row' 세로 나열)
 * 값은 constants/company.ts, 항목 이름은 messages의 about.companyInfo.labels에서 가져옵니다. 항목 순서는 INFO_ROWS를 수정합니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { COMPANY } from "@/constants/company";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const INFO_ROWS = ["name", "ceo", "foundedAt", "employees", "businessAreas", "address", "tel"] as const;

export async function CompanyInfoSection() {
  const { companyInfo: t } = (await getMessages()).about;
  const company = COMPANY[await getLocale()];
  // 회사명은 '국문 / 영문'으로 함께 적습니다(영어 화면은 같은 이름이라 한 번만).
  const values = { ...company, name: [...new Set([company.name, company.nameEn])].join(" / ") };

  return (
    <MotionScope
      aria-labelledby="company-info-title"
      className="grid-layout items-start gap-y-10 bg-subtle px-gutter py-section"
    >
      <Reveal order={1} className="col-span-full lg:col-span-4">
        <SectionTitle id="company-info-title" eyebrow="COMPANY" title={t.title} />
      </Reveal>

      <Reveal as="dl" preset="group" order={2} className="col-span-full grid grid-cols-subgrid border-t border-strong lg:col-span-7 lg:col-start-6">
        {INFO_ROWS.map((id) => (
          <RevealItem key={id} className="col-span-full grid grid-cols-subgrid border-b border-default py-3 md:py-6">
            <dt className="col-span-1 text-label-m text-primary md:col-span-2 md:text-label-l">{t.labels[id]}</dt>
            <dd className="col-span-3 text-body-m text-secondary md:col-span-6 lg:col-span-5">{values[id]}</dd>
          </RevealItem>
        ))}
      </Reveal>
    </MotionScope>
  );
}
