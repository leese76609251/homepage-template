/**
 * 회사소개 > Overview — 섹션 제목(페이지 h1) + 대표 인사말 + 전체 폭 대표 이미지
 * 인사말은 MESSAGE, 서명은 COMPANY.ceo를 수정합니다.
 * 대표 이미지는 public/images/about/overview.webp를 교체합니다. 스크롤에 따라 위아래로 움직이므로 3:2 비율, 가로 2200px 정도를 권장합니다.
 */
import Image from "next/image";
import { SectionTitle } from "@/components/user/SectionTitle";
import { COMPANY } from "@/constants/company";
import { MotionScope, Parallax, Reveal, RevealItem } from "@/lib/motion";

const MESSAGE = [
  "LEESE는 1998년 산업 소재 유통으로 출발해 에너지, 스마트 물류, 엔지니어링까지 사업 영역을 넓히며 산업의 기반을 만들어 왔습니다.",
  "우리는 고객이 마주한 문제를 가장 가까이에서 이해하고, 검증된 기술과 경험으로 실질적인 해법을 제시하는 것을 사명으로 삼고 있습니다.",
  "앞으로도 LEESE는 환경과 사회, 그리고 이해관계자와 함께 성장하는 지속 가능한 경영으로 고객의 내일을 함께 준비하겠습니다.",
] as const;

export function OverviewSection() {
  return (
    <>
      <MotionScope
        aria-labelledby="overview-title"
        className="grid-layout items-start gap-y-10 px-gutter pt-16 pb-section md:pt-30 lg:pt-45.5"
      >
        <Reveal preset="group" order={1} className="col-span-full lg:col-span-5">
          <SectionTitle
            staggered
            as="h1"
            id="overview-title"
            eyebrow="OVERVIEW"
            title={"산업의 내일을 함께 만드는\n신뢰의 파트너, LEESE"}
          />
        </Reveal>

        <Reveal
          preset="group"
          order={2}
          className="col-span-full flex flex-col gap-6 md:gap-8 lg:col-span-6 lg:col-start-7 lg:pt-40"
        >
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
      </MotionScope>

      {/* 전체 폭 이미지 (PC 1920×860) */}
      <div className="relative aspect-4/3 overflow-hidden md:aspect-1920/860">
        <Parallax placement="inline">
          {/* 세로로 길게 깔리므로 좁은 화면에서는 화면 폭보다 큰 이미지가 필요합니다. */}
          <Image
            src="/images/about/overview.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 125vw, (min-width: 768px) 150vw, 260vw"
            className="object-cover"
          />
        </Parallax>
      </div>
    </>
  );
}
