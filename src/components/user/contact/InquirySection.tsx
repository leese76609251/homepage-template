/**
 * 문의하기 본문 — Figma '문의하기' > Inquiry (왼쪽 Info: 제목·연락처 / 오른쪽 Form)
 *
 * - 데스크톱 폭 비율은 Figma와 같습니다: Info 440 : 간격 120 : Form 880 (콘텐츠 1440 기준).
 *   모바일·태블릿은 Info → Form 순서로 쌓입니다.
 * - 애니메이션: Info(group, order 1) → Form(single, order 2)
 * - 연락처 값은 constants/company.ts, 문구는 messages의 contact에서 가져옵니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { COMPANY } from "@/constants/company";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { ContactForm } from "./ContactForm";

export async function InquirySection() {
  const { info: t, form } = (await getMessages()).contact;
  const company = COMPANY[await getLocale()];
  const rows = [
    { label: t.labels.tel, value: company.tel, href: `tel:${company.tel}` },
    { label: t.labels.email, value: company.email, href: `mailto:${company.email}` },
    { label: t.labels.businessHours, value: company.businessHours },
  ];

  return (
    <MotionScope
      aria-labelledby="inquiry-title"
      className="flex flex-col gap-12 px-gutter py-section md:gap-16 lg:flex-row lg:items-start lg:justify-between lg:gap-0"
    >
      <Reveal preset="group" order={1} className="flex flex-col gap-8 md:gap-10 lg:w-[30.5%] lg:gap-12">
        <RevealItem>
          <SectionTitle
            id="inquiry-title"
            eyebrow="CONTACT US"
            title={t.title}
            description={t.description}
          />
        </RevealItem>
        <RevealItem as="dl" className="border-t border-strong">
          {rows.map((row) => (
            <div key={row.label} className="flex gap-8 border-b border-default py-3 md:py-6">
              <dt className="w-24 shrink-0 text-label-m text-primary md:w-50 md:text-label-l lg:w-[45%]">
                {row.label}
              </dt>
              <dd className="min-w-0 text-body-m wrap-anywhere text-secondary">
                {row.href ? (
                  <a href={row.href} className="transition-colors duration-300 hover:text-primary">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </RevealItem>
      </Reveal>

      <Reveal order={2} className="lg:w-[61.1%]">
        <ContactForm text={form} />
      </Reveal>
    </MotionScope>
  );
}
