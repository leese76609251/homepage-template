/**
 * 메인 히어로 — Figma 메인 > Hero
 * Header(투명, 96px)가 위에 겹치므로 상단 여백을 확보합니다. 화면 높이를 채우고 콘텐츠는 하단 정렬입니다.
 */
import Image from "next/image";
import { Button } from "@/components/common/Button";
import { USER_ROUTES } from "@/constants/routes";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

export function HeroSection() {
  return (
    <MotionScope className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-inverse px-gutter pt-36 pb-section">
      <Image
        src="/images/main/hero-bg.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Dim: 상단 어둡게 + 전체 45% 블랙 */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45 bg-linear-to-b from-gray-950 to-transparent" />

      <div className="flex items-end justify-between gap-10">
        <div className="flex flex-col items-start gap-8 lg:gap-12">
          <Reveal
            as="h1"
            order={1}
            className="text-heading-3 text-inverse sm:text-heading-2 md:text-heading-1 lg:text-display-1"
          >
            신뢰로 연결하고,
            <br />
            기술로 앞서갑니다
          </Reveal>
          <Reveal as="p" order={2} className="text-body-m text-inverse-secondary lg:text-body-l">
            LEESE는 소재·에너지·물류 분야의 통합 솔루션으로{" "}
            <br className="hidden sm:block" />
            고객의 지속 가능한 성장을 함께 만들어 갑니다.
          </Reveal>
          <Reveal preset="group" order={3} className="flex flex-wrap gap-3 md:gap-4">
            <RevealItem>
              <Button href={USER_ROUTES.about} variant="accent">
                회사 소개
              </Button>
            </RevealItem>
            <RevealItem>
              <Button href={USER_ROUTES.contact} variant="outline-inverse">
                문의하기
              </Button>
            </RevealItem>
          </Reveal>
        </div>

        <Reveal
          effect="fade-in"
          order={4}
          aria-hidden
          className="hidden shrink-0 flex-col items-center gap-4 md:flex"
        >
          <span className="text-eyebrow text-inverse-secondary">SCROLL</span>
          {/* 선: 반투명 트랙 위에서 ::after(흰색)가 대기 0.4s → 채움 0.4s → 유지 0.6s → 비움 0.6s를 반복 */}
          <span className="scroll-line relative h-16 w-px bg-white/50 after:absolute after:inset-0 after:bg-white after:animate-scroll-line" />
        </Reveal>
      </div>
    </MotionScope>
  );
}
