/**
 * 회사소개 > Numbers — 숫자로 보는 LEESE (Figma 'Stat Item' 4개)
 * 기준일과 지표는 messages의 about.numbers에서 수정합니다.
 * 숫자는 슬롯머신 효과(SlotNumber)로 표시합니다. slotOrder는 Stats의 order(2)와 같게 둡니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { StatItem } from "@/components/user/StatItem";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal } from "@/lib/motion";

export async function NumbersSection() {
  const { numbers: t } = (await getMessages()).about;
  return (
    <MotionScope aria-labelledby="numbers-title" className="flex flex-col gap-10 px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal order={1}>
        <SectionTitle id="numbers-title" eyebrow="NUMBERS" title={t.title} description={t.baseDate} />
      </Reveal>

      <Reveal as="ul" preset="group" order={2} className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:grid-cols-4">
        {t.stats.map((stat) => (
          <StatItem key={stat.label} {...stat} slotOrder={2} />
        ))}
      </Reveal>
    </MotionScope>
  );
}
