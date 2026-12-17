/**
 * ESG > Goals — Figma 'ESG' > Goals (2030 정량 목표 4개)
 *
 * 애니메이션 (Figma 주석, 섹션 트리거)
 * - Section Title: preset single, order 1
 * - Stats: preset group, order 2 + 숫자 슬롯머신 효과
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { StatItem, type Stat } from "@/components/user/StatItem";
import { MotionScope, Reveal } from "@/lib/motion";

const GOALS: Stat[] = [
  { value: "50", unit: "%", label: "친환경 사업 매출 비중" },
  { value: "40", unit: "%", label: "탄소 배출 감축 (2020년 대비)" },
  { value: "0", unit: "건", label: "중대재해" },
  { value: "100", unit: "%", label: "협력사 ESG 평가 참여" },
];

export function GoalsSection() {
  return (
    <MotionScope
      aria-labelledby="esg-goals-title"
      className="flex flex-col gap-10 bg-subtle px-gutter py-section md:gap-12 lg:gap-16"
    >
      <Reveal order={1}>
        <SectionTitle
          id="esg-goals-title"
          eyebrow="2030 GOALS"
          title="2030 ESG 핵심 목표"
          description="LEESE는 정량 목표를 설정하고 매년 이행 현황을 공개합니다."
        />
      </Reveal>
      <Reveal
        as="ul"
        preset="group"
        order={2}
        className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4 lg:gap-x-8"
      >
        {GOALS.map((goal) => (
          <StatItem key={goal.label} {...goal} slotOrder={2} />
        ))}
      </Reveal>
    </MotionScope>
  );
}
