/**
 * 서비스소개 > Process — Figma '서비스소개 - 분야 탭' > Process ('Process Step' 5개)
 * 분야와 관계없이 공통입니다. 단계는 messages의 services.process에서 수정하며, 번호(STEP 01…)는 순서대로 자동으로 붙습니다.
 *
 * 애니메이션 (Figma 주석): 제목 single order 1 → 단계 목록 group order 2
 * 단계 목록은 모바일 1열 → sm 2열 → lg 5열입니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

export async function ProcessSection() {
  const { process: t } = (await getMessages()).services;
  return (
    <MotionScope
      aria-labelledby="process-title"
      className="flex flex-col gap-10 bg-subtle px-gutter py-section md:gap-12 lg:gap-16"
    >
      <Reveal order={1}>
        <SectionTitle
          id="process-title"
          eyebrow="PROCESS"
          title={t.title}
          description={t.description}
        />
      </Reveal>

      <Reveal as="ol" preset="group" order={2} className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {t.steps.map((step, index) => (
          <RevealItem
            as="li"
            key={step.title}
            className="flex flex-col items-start gap-3 border-t border-inverse pt-6 md:border-t-2 md:border-strong lg:gap-4 lg:pt-8"
          >
            <span className="text-eyebrow text-accent">STEP {String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-title-2 text-primary md:text-title-1">{step.title}</h3>
            <p className="text-body-s text-secondary">{step.description}</p>
          </RevealItem>
        ))}
      </Reveal>
    </MotionScope>
  );
}
