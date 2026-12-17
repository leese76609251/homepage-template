/**
 * 회사소개 > Numbers — 숫자로 보는 LEESE (Figma 'Stat Item' 4개)
 * 기준일(STATS_BASE_DATE)과 STATS만 수정하면 됩니다.
 * 숫자는 슬롯머신 효과(SlotNumber)로 표시합니다. slotOrder는 Stats의 order(2)와 같게 둡니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { StatItem, type Stat } from "@/components/user/StatItem";
import { MotionScope, Reveal } from "@/lib/motion";

const STATS_BASE_DATE = "2026년 12월 기준";

const STATS: readonly Stat[] = [
  { value: "1.2", unit: "조원", label: "연 매출액" },
  { value: "1,250", unit: "명", label: "임직원" },
  { value: "38", unit: "개국", label: "해외 거점" },
  { value: "1,200", unit: "+", label: "누적 프로젝트" },
];

export function NumbersSection() {
  return (
    <MotionScope aria-labelledby="numbers-title" className="flex flex-col gap-10 px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal order={1}>
        <SectionTitle id="numbers-title" eyebrow="NUMBERS" title="숫자로 보는 LEESE" description={STATS_BASE_DATE} />
      </Reveal>

      <Reveal as="ul" preset="group" order={2} className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:grid-cols-4">
        {STATS.map((stat) => (
          <StatItem key={stat.label} {...stat} slotOrder={2} />
        ))}
      </Reveal>
    </MotionScope>
  );
}
