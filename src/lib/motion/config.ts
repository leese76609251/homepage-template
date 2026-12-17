/**
 * 애니메이션 공통 설정 (AGENTS.md > 애니메이션 > 공통사항)
 * 값을 바꾸면 모든 Reveal 애니메이션에 반영됩니다. CSS 쪽 값은 styles/theme.css의 --ease-motion, --duration-motion.
 */

/** 재생 시간(초) */
export const MOTION_DURATION = 0.8;

/** ease in-out: cubic-bezier(0.42, 0, 0.58, 1) */
export const MOTION_EASE = "easeInOut" as const;

/** once: false → 트리거 영역을 벗어나면 초기 상태로 돌아가고, 다시 들어오면 재생합니다. */
export const MOTION_ONCE = false;

/**
 * 트리거 지점: 요소가 화면 상단으로부터 75% 지점에 닿았을 때.
 * 뷰포트 하단 25%를 관찰 영역에서 제외하는 방식입니다.
 */
export const MOTION_TRIGGER_MARGIN = "0px 0px -25% 0px" as const;

/** group 프리셋에서 자식 요소 사이의 순차 간격(초) */
export const MOTION_STAGGER = 0.1;

/** order 숫자 1당 시작 간격(초). order 1 = 0s, order 2 = 0.3s … */
export const MOTION_ORDER_GAP = 0.3;

/** parallax 배경이 느려지는 정도(0~1). 0.3 = 앞의 내용보다 30% 느리게 움직입니다. */
export const MOTION_PARALLAX_AMOUNT = 0.3;

/** order(1부터 시작)를 시작 지연 시간(초)으로 바꿉니다. */
export function getOrderDelay(order = 1): number {
  return Math.max(0, order - 1) * MOTION_ORDER_GAP;
}
