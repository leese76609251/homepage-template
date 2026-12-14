"use client";

/**
 * 트리거 영역 (AGENTS.md > 트리거)
 * - Figma 주석 없음   → 요소가 속한 <section>을 MotionScope로 만듭니다. (as 기본값 'section')
 * - trigger: scope   → 주석이 달린 영역을 <MotionScope as="div">로 감쌉니다.
 * 안쪽 Reveal들은 이 영역이 화면 75% 지점에 닿을 때 order 순서대로 재생됩니다.
 *
 * 서버 컴포넌트 안에서 그대로 사용할 수 있습니다(children은 서버 컴포넌트여도 됩니다).
 */
import { createContext, useRef, type ReactNode } from "react";
import { useInView, type HTMLMotionProps } from "motion/react";
import { MOTION_ONCE, MOTION_TRIGGER_MARGIN } from "./config";
import { MOTION_TAGS, type MotionTagName } from "./tags";

/** 가장 가까운 MotionScope의 inView 상태. 바깥이면 null */
export const MotionScopeContext = createContext<boolean | null>(null);

type ScopeTag = Extract<
  MotionTagName,
  "section" | "div" | "article" | "header" | "footer" | "aside" | "main" | "ul" | "ol"
>;

export interface MotionScopeProps extends Omit<HTMLMotionProps<"div">, "children"> {
  as?: ScopeTag;
  children?: ReactNode;
}

export function MotionScope({ as = "section", children, ...rest }: MotionScopeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: MOTION_TRIGGER_MARGIN, once: MOTION_ONCE });
  const Tag = MOTION_TAGS[as];

  return (
    <Tag ref={ref} {...rest}>
      <MotionScopeContext value={inView}>{children}</MotionScopeContext>
    </Tag>
  );
}
