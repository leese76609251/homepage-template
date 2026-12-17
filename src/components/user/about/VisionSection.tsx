/**
 * 회사소개 > Vision — 비전 문구 + 핵심가치 카드 3개 (어두운 배경, Figma 'ESG Pillar' 재사용)
 */
import { PillarCard } from "@/components/user/PillarCard";
import { SectionTitle } from "@/components/user/SectionTitle";
import { MotionScope, Reveal } from "@/lib/motion";

const CORE_VALUES = [
  { title: "신뢰 · Trust", description: "약속을 지키는 책임감으로 고객과 오랜 신뢰를 쌓습니다." },
  { title: "혁신 · Innovation", description: "끊임없는 기술 혁신으로 더 나은 해법을 제시합니다." },
  { title: "상생 · Partnership", description: "협력사·지역사회와 함께 성장하는 가치를 만듭니다." },
] as const;

export function VisionSection() {
  return (
    <MotionScope aria-labelledby="vision-title" className="flex flex-col gap-10 bg-inverse px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal preset="group" order={1}>
        <SectionTitle
          staggered
          id="vision-title"
          theme="dark"
          eyebrow="VISION"
          title={"지속 가능한 산업 생태계를 선도하는\n글로벌 솔루션 파트너"}
          description="LEESE는 2030년까지 친환경 사업 매출 비중 50% 달성을 목표로 지속 가능한 성장을 이어갑니다."
        />
      </Reveal>

      <Reveal as="ul" preset="group" order={2} className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {CORE_VALUES.map((value, index) => (
          <PillarCard
            key={value.title}
            mark={String(index + 1).padStart(2, "0")}
            title={value.title}
            description={value.description}
          />
        ))}
      </Reveal>
    </MotionScope>
  );
}
