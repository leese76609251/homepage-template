/**
 * 서비스소개 > Intro — Figma '서비스소개 - 분야 탭' > Intro
 * 분야 탭(Sub Tab) 위에 놓입니다. 제목(single, order 1)과 설명(single, order 2)이 가로로 놓이며, 너비는 레이아웃 그리드 칸 수로 정합니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal } from "@/lib/motion";

export async function IntroSection() {
  const { intro: t } = (await getMessages()).services;
  return (
    <MotionScope
      aria-labelledby="service-intro-title"
      className="grid-layout items-end gap-y-6 px-gutter pt-section pb-16 md:gap-y-8 md:pb-20 lg:pb-30"
    >
      <Reveal order={1} className="col-span-full lg:col-span-5">
        <SectionTitle id="service-intro-title" eyebrow="SERVICE" title={t.title} />
      </Reveal>
      <Reveal as="p" order={2} className="col-span-full text-body-l text-secondary lg:col-span-6 lg:col-start-7">
        {t.description}
      </Reveal>
    </MotionScope>
  );
}
