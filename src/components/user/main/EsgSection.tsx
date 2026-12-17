/**
 * 메인 ESG — Figma 메인 > ESG (3대 축 카드 + 하단 marquee 문구)
 */
import { Button } from "@/components/common/Button";
import { PillarCard } from "@/components/user/PillarCard";
import { SectionTitle } from "@/components/user/SectionTitle";
import { USER_ROUTES } from "@/constants/routes";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const PILLARS = [
  {
    letter: "E",
    title: "Environment · 환경",
    description: "탄소 배출 저감과 자원 순환을 통해 환경 영향을 최소화합니다.",
  },
  {
    letter: "S",
    title: "Social · 사회",
    description: "안전한 일터와 지역사회 상생으로 함께 성장합니다.",
  },
  {
    letter: "G",
    title: "Governance · 지배구조",
    description: "투명하고 윤리적인 의사결정으로 신뢰를 지켜갑니다.",
  },
] as const;

const MARQUEE_TEXT = "SUSTAINABLE GROWTH  ·  TRUSTED PARTNER  ·  BETTER TOMORROW  ·";

export function EsgSection() {
  return (
    <MotionScope aria-labelledby="esg-title" className="overflow-hidden bg-inverse py-section">
      <div className="flex flex-col gap-10 px-gutter md:gap-12 lg:gap-16">
        <Reveal
          preset="group"
          order={1}
          className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between"
        >
          <RevealItem>
            <SectionTitle
              id="esg-title"
              theme="dark"
              eyebrow="ESG"
              title={"지속 가능한 내일을 위한\nLEESE의 ESG 경영"}
              description="환경, 사회, 지배구조 전 영역에서 책임 있는 경영으로 이해관계자와 함께 성장합니다."
            />
          </RevealItem>
          <RevealItem>
            <Button href={USER_ROUTES.esg} variant="outline-inverse" size="medium">
              ESG 경영 보기
            </Button>
          </RevealItem>
        </Reveal>

        <Reveal as="ul" preset="group" order={2} className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {PILLARS.map((pillar) => (
            <PillarCard
              key={pillar.letter}
              mark={pillar.letter}
              title={pillar.title}
              description={pillar.description}
              href={USER_ROUTES.esg}
            />
          ))}
        </Reveal>
      </div>

      {/* marquee: 같은 문구를 두 번 넣어 -50% 이동으로 끊김 없이 반복합니다. 간격은 gap 대신 padding으로 둡니다. */}
      <div aria-hidden className="mt-16 overflow-hidden lg:mt-24">
        <div className="marquee-track animate-marquee text-heading-1 whitespace-pre text-white/12 [--marquee-duration:40s] lg:text-display-1">
          <span className="pr-16">{MARQUEE_TEXT}</span>
          <span className="pr-16">{MARQUEE_TEXT}</span>
        </div>
      </div>
    </MotionScope>
  );
}
