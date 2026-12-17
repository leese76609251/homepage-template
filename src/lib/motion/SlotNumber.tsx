"use client";

/**
 * SlotNumber: 숫자가 슬롯머신처럼 굴러가 멈추는 효과
 *
 *   Figma 주석                          코드
 *   숫자에 슬롯머신 효과, order: 2  →  <SlotNumber value="1,200" order={2} />
 *   trigger: self                   →  <SlotNumber value="98" trigger="self" />
 *
 * - 자릿수마다 0~9 세로 띠가 굴러가 목표 숫자에서 멈춥니다. 쉼표·소수점 등 숫자가 아닌 글자는 고정입니다.
 * - 트리거·order·once는 Reveal과 같습니다(가까운 MotionScope 기준, 없으면 요소 자신).
 * - 자릿수 사이 시작 간격은 group 프리셋과 같은 0.1s입니다.
 * - 글자 크기·굵기·색은 className으로 지정합니다. 스크린리더에는 최종 값만 읽힙니다.
 */
import { useContext, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_ONCE,
  MOTION_STAGGER,
  MOTION_TRIGGER_MARGIN,
  getOrderDelay,
} from "./config";
import { MotionScopeContext } from "./MotionScope";

export interface SlotNumberProps {
  /** 표시할 값. 예) 25, "1,200", "98.5" */
  value: string | number;
  /** 시작 순서 (Reveal과 동일, 1부터) */
  order?: number;
  /** 'self'면 요소 자신이 트리거가 되어 단독 재생합니다. */
  trigger?: "self";
  /** 목표 숫자에 닿기 전 0~9를 몇 바퀴 돌지 (기본 1) */
  rounds?: number;
  /** 재생 시간(초). 기본값은 공통 duration */
  duration?: number;
  className?: string;
}

export function SlotNumber({
  value,
  order = 1,
  trigger,
  rounds = 1,
  duration = MOTION_DURATION,
  className,
}: SlotNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const scopeInView = useContext(MotionScopeContext);
  const selfInView = useInView(ref, { margin: MOTION_TRIGGER_MARGIN, once: MOTION_ONCE });
  const reduceMotion = useReducedMotion();

  const inView = trigger === "self" || scopeInView === null ? selfInView : scopeInView;
  const baseDelay = trigger === "self" ? 0 : getOrderDelay(order);
  const chars = String(value).split("");
  let digitIndex = 0;

  return (
    <span ref={ref} className={cn("inline-flex tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex">
        {chars.map((char, i) => {
          if (!/\d/.test(char)) return <span key={i}>{char}</span>;

          const target = Number(char);
          const strip = [...Array.from({ length: rounds * 10 }, (_, n) => n % 10), ...Array.from({ length: target + 1 }, (_, n) => n)];
          const endY = `${(-(strip.length - 1) / strip.length) * 100}%`;
          const delay = baseDelay + digitIndex++ * MOTION_STAGGER;
          const show = reduceMotion || inView;

          return (
            <span key={i} className="relative inline-block h-[1lh] overflow-hidden">
              <motion.span
                className="flex flex-col"
                initial={reduceMotion ? false : { y: "0%" }}
                animate={{ y: show ? endY : "0%" }}
                transition={show ? { duration, ease: MOTION_EASE, delay } : { duration: 0 }}
              >
                {strip.map((digit, n) => (
                  <span key={n} className="block h-[1lh]">
                    {digit}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
