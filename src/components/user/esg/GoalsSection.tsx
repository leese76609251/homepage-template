/**
 * ESG > Goals — Figma 'ESG' > Goals (2030 정량 목표 4개, 문구는 messages의 esg.goals)
 *
 * 애니메이션 (Figma 주석, 섹션 트리거)
 * - Section Title: preset single, order 1
 * - Stats: preset group, order 2 + 숫자 슬롯머신 효과
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { StatItem } from "@/components/user/StatItem";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal } from "@/lib/motion";

export async function GoalsSection() {
  const { goals: t } = (await getMessages()).esg;
  return (
    <MotionScope
      aria-labelledby="esg-goals-title"
      className="flex flex-col gap-10 bg-subtle px-gutter py-section md:gap-12 lg:gap-16"
    >
      <Reveal order={1}>
        <SectionTitle
          id="esg-goals-title"
          eyebrow="2030 GOALS"
          title={t.title}
          description={t.description}
        />
      </Reveal>
      <Reveal
        as="ul"
        preset="group"
        order={2}
        className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4 lg:gap-x-8"
      >
        {t.stats.map((goal) => (
          <StatItem key={goal.label} {...goal} slotOrder={2} />
        ))}
      </Reveal>
    </MotionScope>
  );
}
