/**
 * 메인 히어로 — Figma 메인 > Hero
 * Header(투명)가 위에 겹치므로 상단 여백을 확보합니다.
 * - 모바일: 화면 높이의 80%, 콘텐츠는 세로 가운데 정렬 (Figma 주석 'height: 80vh')
 * - 태블릿·PC: 화면 높이를 채우고 콘텐츠는 하단 정렬
 * - 배경 이미지는 스크롤할 때 글자보다 느리게 움직입니다(Figma 주석 'preset: parallax').
 */
import Image from "next/image";
import { Button } from "@/components/common/Button";
import { USER_ROUTES } from "@/constants/routes";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Parallax, Reveal, RevealItem } from "@/lib/motion";

export async function HeroSection() {
  const { hero: t } = (await getMessages()).home;
  return (
    <MotionScope className="relative isolate flex min-h-[80svh] flex-col justify-center overflow-hidden bg-inverse px-gutter pt-36 pb-section md:min-h-svh md:justify-end">
      <Parallax className="-z-20">
        <Image src="/images/main/hero-bg.webp" alt="" fill preload sizes="100vw" className="object-cover" />
      </Parallax>
      {/* Dim: 상단 어둡게 + 전체 45% 블랙 */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45 bg-linear-to-b from-gray-950 to-transparent" />

      <div className="flex items-end justify-between gap-10">
        <div className="flex flex-col items-start gap-8 lg:gap-12">
          <Reveal
            as="h1"
            order={1}
            className="text-heading-3 whitespace-pre-line text-inverse sm:text-heading-2 md:text-heading-1 lg:text-display-1"
          >
            {t.title}
          </Reveal>
          <Reveal as="p" order={2} className="text-body-l text-inverse-secondary sm:whitespace-pre-line">
            {t.description}
          </Reveal>
          <Reveal preset="group" order={3} className="flex flex-wrap gap-x-5 gap-y-3 md:gap-4">
            <RevealItem>
              <Button href={USER_ROUTES.about} variant="accent" mobileSize="small">
                {t.about}
              </Button>
            </RevealItem>
            <RevealItem>
              <Button href={USER_ROUTES.contact} variant="outline-inverse" mobileSize="small">
                {t.contact}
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
