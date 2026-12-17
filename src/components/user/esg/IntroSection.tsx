/**
 * ESG > Intro — Figma 'ESG' > Intro
 * 제목(single, order 1)과 설명(single, order 2)이 가로로 놓이며, 너비는 레이아웃 그리드 칸 수로 정합니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { MotionScope, Reveal } from "@/lib/motion";

export function IntroSection() {
  return (
    <MotionScope
      aria-labelledby="esg-intro-title"
      className="grid-layout items-end gap-y-6 px-gutter pt-section pb-10 md:gap-y-8 md:pb-12 lg:pb-16"
    >
      <Reveal order={1} className="col-span-full lg:col-span-5">
        <SectionTitle id="esg-intro-title" eyebrow="ESG MANAGEMENT" title={"지속 가능한 성장을 위한\nLEESE의 약속"} />
      </Reveal>
      <Reveal as="p" order={2} className="col-span-full text-body-m text-secondary lg:col-span-6 lg:col-start-7 lg:text-body-l">
        LEESE는 2020년 ESG 위원회를 출범한 이후, 환경·사회·지배구조 각 영역의 핵심 과제를 선정하고 이행 성과를 투명하게
        공개하고 있습니다.
      </Reveal>
    </MotionScope>
  );
}
