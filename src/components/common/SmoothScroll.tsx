"use client";

/**
 * Lenis 스무스 스크롤 — 루트 레이아웃에서 모든 페이지(사용자·관리자)에 적용합니다.
 * - 네이티브 스크롤 위에서 동작하므로 position: sticky, IntersectionObserver(Reveal 트리거)가 그대로 작동합니다.
 * - 내부 스크롤 영역(모바일 메뉴, 에디터 등)은 allowNestedScroll로 자체 스크롤을 유지합니다.
 *   특정 영역에서 Lenis를 완전히 끄려면 그 요소에 data-lenis-prevent 속성을 붙입니다.
 * - <html>에 overflow: hidden을 주면(모바일 메뉴 열림 등) autoToggle로 자동 정지합니다.
 * - prefers-reduced-motion 사용자는 Lenis가 스스로 보간을 끕니다(respectReducedMotion 기본값).
 * - 코드에서 스크롤을 옮길 때: const lenis = useLenis(); lenis?.scrollTo("#id") (import { useLenis } from "lenis/react")
 */
import { ReactLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import "lenis/dist/lenis.css";

const LENIS_OPTIONS: LenisOptions = {
  lerp: 0.1, // 보간 정도(작을수록 더 미끄러짐)
  anchors: true, // #앵커 링크(본문 바로가기 등)도 부드럽게 이동
  allowNestedScroll: true,
  autoToggle: true,
  stopInertiaOnNavigate: true, // 페이지 이동 시 남은 관성 스크롤 중단
};

export function SmoothScroll({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      {children}
    </ReactLenis>
  );
}
