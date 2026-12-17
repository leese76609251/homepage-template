/**
 * 페이지 하단 문의 유도 배너 — Figma 'Contact Banner' (Property 1=Variant2, Footer 바로 위에 배치)
 * 메인·회사소개 등 여러 페이지에서 그대로 사용합니다.
 *
 * 애니메이션 (Figma 주석)
 * - Copy(제목 + 링크): preset group, order 1
 * - 오른쪽 문구(성공적인 사업의 파트너 · LEESE): preset group, order 2
 * - 링크 hover·focus-visible: 밑줄(::after) width 0 → 100%, 화살표 오른쪽 이동
 */
import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { USER_ROUTES } from "@/constants/routes";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

export function ContactBanner() {
  return (
    <MotionScope
      aria-labelledby="contact-banner-title"
      className="flex flex-col gap-10 bg-accent px-gutter py-16 text-inverse md:flex-row md:items-start md:justify-between md:py-20 lg:py-24"
    >
      <Reveal preset="group" order={1} className="flex flex-col items-start gap-6">
        <RevealItem as="h2" id="contact-banner-title" className="text-title-1 md:text-heading-4 lg:text-heading-3">
          성공적인 비즈니스를 위한 첫걸음
          <br />
          LEESE와 함께 시작하세요
        </RevealItem>
        <RevealItem>
          {/* 밑줄: ::after로 그리며 평소 width 0 → hover·키보드 포커스 시 100% (왼쪽에서 오른쪽으로) */}
          <Link
            href={USER_ROUTES.contact}
            className="group relative inline-flex items-center gap-2.5 pb-0.5 text-heading-3 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-(--border-color-inverse-strong) after:transition-[width] after:duration-300 after:ease-motion hover:after:w-full focus-visible:after:w-full md:text-heading-2 lg:text-heading-1"
          >
            프로젝트 문의하기
            <Icon
              name="arrow_forward"
              className="size-10 shrink-0 transition-transform duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2 md:size-13 lg:size-[68px]"
            />
          </Link>
        </RevealItem>
      </Reveal>

      <Reveal as="p" preset="group" order={2} className="flex items-center gap-6 text-caption whitespace-nowrap">
        <RevealItem as="span">성공적인 사업의 파트너</RevealItem>
        <RevealItem as="span" className="text-eyebrow">
          LEESE
        </RevealItem>
      </Reveal>
    </MotionScope>
  );
}
