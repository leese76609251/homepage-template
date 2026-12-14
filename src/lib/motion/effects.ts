/**
 * 애니메이션 효과와 프리셋 정의 (AGENTS.md > 애니메이션 효과 / 프리셋 / 커스텀 규칙)
 *
 * 효과    | 시작 → 끝
 * up      | y 20px → 0
 * fade-in | opacity 0 → 1
 * up-crop | y 20px → 0, 부모 overflow: hidden (Reveal이 감싸는 요소를 자동으로 만듭니다)
 * marquee | CSS 전용 → styles/motion.css
 *
 * 프리셋  | 효과
 * single  | up + fade-in (요소 자신)
 * group   | up + fade-in (자식 RevealItem에 stagger 0.1s)
 *
 * 커스텀 조합은 '+'로 연결합니다: effect="up-crop+fade-in"
 */
import type { Transition, Variant } from "motion/react";
import { MOTION_DURATION, MOTION_EASE } from "./config";

export const MOTION_EFFECTS = ["up", "fade-in", "up-crop"] as const;
export type MotionEffect = (typeof MOTION_EFFECTS)[number];

/** 'up' | 'up+fade-in' | ['up', 'fade-in'] 형태를 모두 받습니다. */
export type MotionEffectInput =
  | MotionEffect
  | `${MotionEffect}+${MotionEffect}`
  | `${MotionEffect}+${MotionEffect}+${MotionEffect}`
  | readonly MotionEffect[];

export type MotionPreset = "single" | "group";

/** 프리셋별 효과 */
export const PRESET_EFFECTS: Record<MotionPreset, readonly MotionEffect[]> = {
  single: ["up", "fade-in"],
  group: ["up", "fade-in"],
};

const OFFSET_Y = 20;

const EFFECT_STATES: Record<MotionEffect, { hidden: Variant; visible: Variant }> = {
  up: { hidden: { y: OFFSET_Y }, visible: { y: 0 } },
  "fade-in": { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  "up-crop": { hidden: { y: OFFSET_Y }, visible: { y: 0 } },
};

/** 문자열·배열 입력을 효과 배열로 정리합니다. 알 수 없는 이름은 개발 환경에서 경고합니다. */
export function parseEffects(input: MotionEffectInput): MotionEffect[] {
  const list = typeof input === "string" ? input.split("+") : [...input];
  const effects = list
    .map((name) => name.trim())
    .filter((name): name is MotionEffect => {
      const valid = (MOTION_EFFECTS as readonly string[]).includes(name);
      if (!valid && process.env.NODE_ENV !== "production") {
        console.warn(`[motion] 알 수 없는 효과: "${name}"`);
      }
      return valid;
    });
  return Array.from(new Set(effects));
}

/** up-crop이 포함되면 부모 요소에 overflow: hidden이 필요합니다. */
export function needsCrop(effects: readonly MotionEffect[]): boolean {
  return effects.includes("up-crop");
}

export function baseTransition(delay = 0): Transition {
  return { duration: MOTION_DURATION, ease: MOTION_EASE, delay };
}

/**
 * 효과 배열을 Motion variants(hidden / visible)로 합칩니다.
 * visible은 delay를 적용하고, hidden(트리거 이탈 시 복귀)은 지연 없이 돌아갑니다.
 */
export function buildVariants(effects: readonly MotionEffect[], delay = 0) {
  const hidden: Record<string, unknown> = {};
  const visible: Record<string, unknown> = {};
  for (const effect of effects) {
    Object.assign(hidden, EFFECT_STATES[effect].hidden);
    Object.assign(visible, EFFECT_STATES[effect].visible);
  }
  return {
    hidden: { ...hidden, transition: baseTransition(0) },
    visible: { ...visible, transition: baseTransition(delay) },
  } as { hidden: Variant; visible: Variant };
}
