"use client";

/**
 * Parallax: 스크롤할 때 배경이 앞의 내용보다 느리게 움직이는 프리셋 (Figma 주석 'preset: parallax')
 *
 *   <section className="relative isolate overflow-hidden">
 *     <Parallax className="-z-10">
 *       <Image src="…" alt="" fill className="object-cover" />
 *     </Parallax>
 *     글자…
 *   </section>
 *
 * - 부모(relative)를 가득 채우는 배경용입니다. 놓이는 위치에 따라 placement를 고릅니다.
 *   top(기본): 페이지 맨 위에서 시작하는 영역(서브페이지 상단·히어로).
 *     배경이 밀려 생기는 위쪽 틈은 항상 화면 밖에 있어, 이미지를 확대하지 않아도 빈 곳이 보이지 않습니다.
 *   inline: 본문 중간의 이미지. 화면 아래에서 들어와 위로 나갈 때까지 움직입니다.
 *     움직일 여유만큼 이미지를 영역보다 높게 깔아 일부만 보이므로, 세로로 여유 있는 사진(3:2 이상)을 씁니다.
 * - 시간이 아니라 스크롤 위치를 따라 움직이므로 duration·order·trigger는 적용되지 않습니다.
 * - 기기에서 '동작 줄이기'를 켠 사용자에게는 움직이지 않습니다.
 */
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { MOTION_PARALLAX_AMOUNT } from "./config";

export interface ParallaxProps {
  /** 느려지는 정도(0~1). 0 = 내용과 같은 속도, 0.3 = 30% 느리게, 1 = 화면에 고정된 것처럼 보임 */
  amount?: number;
  /** 영역의 위치: 페이지 맨 위면 "top", 본문 중간이면 "inline" */
  placement?: "top" | "inline";
  /** 바깥 틀에 붙습니다(쌓임 순서 -z-* 등). */
  className?: string;
  children: ReactNode;
}

export function Parallax({ amount = MOTION_PARALLAX_AMOUNT, placement = "top", className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inline = placement === "inline";
  // 0: top = 영역 위쪽이 화면 위쪽에 닿음, inline = 영역이 화면 아래에서 들어오기 시작 → 1: 영역이 화면 위로 완전히 사라짐
  const { scrollYProgress } = useScroll({ target: ref, offset: [inline ? "start end" : "start start", "end start"] });
  // 함수 형태로 계산합니다. 값 매핑 형태는 브라우저 ViewTimeline으로 처리될 수 있는데,
  // 부모가 overflow: hidden이면 페이지 스크롤이 아닌 부모를 기준으로 삼아 움직이지 않을 수 있습니다.
  // inline의 이동 거리는 (영역 높이 + 화면 높이) × amount이고, 아래 height가 그만큼 더 높습니다. %는 늘어난 높이 기준이라 (1 + amount)로 나눕니다.
  const y = useTransform(() => {
    const progress = scrollYProgress.get();
    return inline ? `calc((100% + 100lvh) * ${(progress * amount) / (1 + amount)})` : `${progress * amount * 100}%`;
  });

  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden", className)}>
      <motion.div
        style={{ y, height: inline ? `calc(${(1 + amount) * 100}% + ${amount * 100}lvh)` : undefined }}
        className={cn(
          "w-full will-change-transform motion-reduce:h-full! motion-reduce:transform-none!",
          inline ? "absolute bottom-0" : "relative h-full",
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}
