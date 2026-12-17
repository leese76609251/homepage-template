/**
 * 회사소개 > Overview — 섹션 제목 + 대표 인사말 + 대표 이미지
 * 인사말은 MESSAGE, 서명은 COMPANY.ceo를 수정합니다. 이미지가 준비되면 ImagePlaceholder를 next/image로 교체합니다.
 */
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { SectionTitle } from "@/components/user/SectionTitle";
import { COMPANY } from "@/constants/company";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const MESSAGE = [
  "LEESE는 1998년 산업 소재 유통으로 출발해 에너지, 스마트 물류, 엔지니어링까지 사업 영역을 넓히며 산업의 기반을 만들어 왔습니다.",
  "우리는 고객이 마주한 문제를 가장 가까이에서 이해하고, 검증된 기술과 경험으로 실질적인 해법을 제시하는 것을 사명으로 삼고 있습니다.",
  "앞으로도 LEESE는 환경과 사회, 그리고 이해관계자와 함께 성장하는 지속 가능한 경영으로 고객의 내일을 함께 준비하겠습니다.",
] as const;

export function OverviewSection() {
  return (
    <MotionScope aria-labelledby="overview-title" className="flex flex-col gap-14 px-gutter py-section lg:gap-24">
      <div className="grid-layout items-start gap-y-10">
        <Reveal preset="group" order={1} className="col-span-full lg:col-span-5">
          <SectionTitle
            staggered
            id="overview-title"
            eyebrow="OVERVIEW"
            title={"산업의 내일을 함께 만드는\n신뢰의 파트너, LEESE"}
          />
        </Reveal>

        <Reveal preset="group" order={2} className="col-span-full flex flex-col gap-6 md:gap-8 lg:col-span-6 lg:col-start-7">
          {MESSAGE.map((paragraph) => (
            <RevealItem as="p" key={paragraph} className="text-body-m text-secondary lg:text-body-l">
              {paragraph}
            </RevealItem>
          ))}
          <RevealItem as="p" className="flex items-center gap-6">
            <span className="text-caption text-tertiary">LEESE 대표이사</span>
            <strong className="text-title-1 tracking-[0.3em] text-primary">{COMPANY.ceo}</strong>
          </RevealItem>
        </Reveal>
      </div>

      <Reveal order={3}>
        <ImagePlaceholder label="회사 대표 이미지 (1440×640)" className="aspect-4/3 rounded-2xl md:aspect-9/4" />
      </Reveal>
    </MotionScope>
  );
}
