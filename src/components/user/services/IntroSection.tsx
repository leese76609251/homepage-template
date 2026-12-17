/**
 * 서비스소개 > Intro — Figma '서비스소개 - 분야 탭' > Intro
 * 분야 탭(Sub Tab) 위에 놓입니다. 제목(single, order 1)과 설명(single, order 2)이 가로로 놓이며, 너비는 레이아웃 그리드 칸 수로 정합니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { MotionScope, Reveal } from "@/lib/motion";

export function IntroSection() {
  return (
    <MotionScope
      aria-labelledby="service-intro-title"
      className="grid-layout items-end gap-y-6 px-gutter pt-section pb-16 md:gap-y-8 md:pb-20 lg:pb-30"
    >
      <Reveal order={1} className="col-span-full lg:col-span-5">
        <SectionTitle id="service-intro-title" eyebrow="SERVICE" title={"고객의 문제에서 출발하는\n통합 산업 솔루션"} />
      </Reveal>
      <Reveal as="p" order={2} className="col-span-full text-body-m text-secondary lg:col-span-6 lg:col-start-7 lg:text-body-l">
        LEESE는 소재, 에너지, 물류, 엔지니어링 네 가지 사업 분야의 전문성을 연결해 기획부터 운영까지 하나의 파트너로 고객의
        프로젝트를 완성합니다.
      </Reveal>
    </MotionScope>
  );
}
