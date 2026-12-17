/**
 * 메인 회사 소개 + 성과 지표 — Figma 메인 > About
 * 지표 숫자는 SlotNumber(슬롯머신 효과)로 표시합니다. STATS만 수정하면 됩니다.
 */
import { Button } from "@/components/common/Button";
import { SectionTitle } from "@/components/user/SectionTitle";
import { StatItem, type Stat } from "@/components/user/StatItem";
import { USER_ROUTES } from "@/constants/routes";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const STATS: readonly Stat[] = [
  { value: "25", unit: "+", label: "년의 업력" },
  { value: "1,200", unit: "+", label: "누적 프로젝트" },
  { value: "38", unit: "개국", label: "해외 거점" },
  { value: "98", unit: "%", label: "고객 재계약률" },
];

export function AboutSection() {
  return (
    <MotionScope aria-labelledby="about-title" className="bg-subtle px-gutter py-section">
      <div className="grid-layout items-start gap-y-14">
        <Reveal preset="group" order={1} className="col-span-full flex flex-col items-start gap-10 lg:col-span-5 lg:gap-12">
          <RevealItem>
            <SectionTitle
              id="about-title"
              eyebrow="ABOUT US"
              title={"고객과 함께 성장해 온\n25년의 신뢰"}
              description="LEESE는 1998년 설립 이후 산업 소재, 에너지, 물류 전반에서 고객의 문제를 함께 해결하며 신뢰를 쌓아 왔습니다."
            />
          </RevealItem>
          <RevealItem>
            <Button href={USER_ROUTES.about} variant="outline" mobileSize="small">
              회사소개 바로가기
            </Button>
          </RevealItem>
        </Reveal>

        <Reveal
          as="ul"
          preset="group"
          order={2}
          className="col-span-full grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:col-span-6 lg:col-start-7 lg:gap-y-12"
        >
          {STATS.map((stat) => (
            <StatItem key={stat.label} {...stat} slotOrder={2} />
          ))}
        </Reveal>
      </div>
    </MotionScope>
  );
}
