"use client";

/**
 * Reveal: Figma 주석(preset / effect / order / trigger)을 그대로 옮겨 쓰는 애니메이션 요소
 *
 *   Figma 주석                      코드
 *   preset: single, order: 2   →  <Reveal preset="single" order={2}>
 *   preset: group, order: 3    →  <Reveal preset="group" order={3}><RevealItem/>…</Reveal>
 *   preset: parallax           →  <Parallax>  (Parallax.tsx, 본문 중간 이미지는 placement="inline")
 *   effect: up-crop, order: 1  →  <Reveal effect="up-crop" order={1}>
 *   effect: up + fade-in       →  <Reveal effect="up+fade-in">
 *   trigger: self              →  <Reveal trigger="self">  (order 무시, 단독 재생)
 *   trigger: scope             →  영역을 <MotionScope as="div">로 감쌉니다.
 *
 * - MotionScope 밖에서 쓰면 자동으로 trigger: self처럼 동작합니다.
 * - 사용자가 '동작 줄이기'를 켜 두면 애니메이션 없이 최종 상태로 표시합니다.
 */
import { createContext, useContext, useRef, type ReactNode } from "react";
import { motion, stagger, useInView, useReducedMotion, type HTMLMotionProps, type Variants } from "motion/react";
import { MOTION_ONCE, MOTION_STAGGER, MOTION_TRIGGER_MARGIN, getOrderDelay } from "./config";
import {
  PRESET_EFFECTS,
  buildVariants,
  needsCrop,
  parseEffects,
  type MotionEffect,
  type MotionEffectInput,
  type MotionPreset,
} from "./effects";
import { MotionScopeContext } from "./MotionScope";
import { MOTION_TAGS, type MotionTagName } from "./tags";

type MotionBaseProps = Omit<HTMLMotionProps<"div">, "variants" | "initial" | "animate" | "children">;

export interface RevealProps extends MotionBaseProps {
  /** 렌더링할 태그 (기본 div) */
  as?: MotionTagName;
  /** 프리셋. effect를 함께 주면 효과는 effect로 바뀝니다(group이면 자식에 적용). */
  preset?: MotionPreset;
  /** 효과 조합: 'up' | 'fade-in' | 'up-crop' | 'up+fade-in' … */
  effect?: MotionEffectInput;
  /** 시작 순서 (1부터, 같은 숫자는 동시 시작, 숫자당 0.3s) */
  order?: number;
  /** 'self'면 요소 자신이 트리거가 되어 단독 재생합니다. */
  trigger?: "self";
  /** up-crop일 때 안쪽(움직이는) 요소의 className. className은 바깥(잘리는) 요소에 적용됩니다. */
  innerClassName?: string;
  children?: ReactNode;
}

/** group 프리셋이 자식 RevealItem에 전달하는 효과 */
const RevealGroupContext = createContext<readonly MotionEffect[] | null>(null);

const joinClass = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ");

export function Reveal({
  as = "div",
  preset = "single",
  effect,
  order = 1,
  trigger,
  className,
  innerClassName,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const scopeInView = useContext(MotionScopeContext);
  const selfInView = useInView(ref, { margin: MOTION_TRIGGER_MARGIN, once: MOTION_ONCE });
  const reduceMotion = useReducedMotion();

  // 트리거: 가까운 MotionScope, 없거나 trigger="self"면 요소 자신
  const inView = trigger === "self" || scopeInView === null ? selfInView : scopeInView;
  const initial = reduceMotion ? false : "hidden";
  const animate = reduceMotion || inView ? "visible" : "hidden";

  const effects = effect ? parseEffects(effect) : PRESET_EFFECTS[preset];
  const delay = trigger === "self" ? 0 : getOrderDelay(order);
  const Tag = MOTION_TAGS[as];

  // group: 컨테이너는 순차 재생만 관리하고, 실제 움직임은 자식 RevealItem이 담당합니다.
  // effect를 함께 주면 자식에 적용할 효과만 바뀝니다. 예) preset="group" effect="up-crop+fade-in"
  if (preset === "group") {
    const groupVariants: Variants = {
      hidden: {},
      visible: { transition: { delayChildren: stagger(MOTION_STAGGER, { startDelay: delay }) } },
    };
    return (
      <RevealGroupContext value={effects}>
        <Tag ref={ref} className={className} variants={groupVariants} initial={initial} animate={animate} {...rest}>
          {children}
        </Tag>
      </RevealGroupContext>
    );
  }

  const variants = buildVariants(effects, delay);

  // up-crop: 바깥 요소가 overflow: hidden으로 잘라내고, 안쪽 요소가 움직입니다.
  if (needsCrop(effects)) {
    return (
      <Tag ref={ref} className={joinClass("overflow-hidden", className)}>
        <motion.span
          className={joinClass("block", innerClassName)}
          variants={variants}
          initial={initial}
          animate={animate}
          {...(rest as HTMLMotionProps<"span">)}
        >
          {children}
        </motion.span>
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className} variants={variants} initial={initial} animate={animate} {...rest}>
      {children}
    </Tag>
  );
}

export interface RevealItemProps extends MotionBaseProps {
  as?: MotionTagName;
  /** up-crop일 때 안쪽 요소의 className */
  innerClassName?: string;
  /**
   * 시작 지연(초)을 직접 지정합니다. 지정하면 부모의 order·stagger 계산 대신 이 값을 씁니다.
   * 화면 밖 복제 요소가 섞인 슬라이더처럼 '보이는 순서'와 DOM 순서가 다를 때만 사용합니다.
   */
  delay?: number;
  children?: ReactNode;
}

/**
 * group 프리셋의 자식 요소. 부모 Reveal의 상태를 이어받아 0.1s 간격으로 순차 재생합니다.
 * <Reveal preset="group" as="ul"><RevealItem as="li">…</RevealItem></Reveal>
 */
export function RevealItem({ as = "div", className, innerClassName, delay, children, ...rest }: RevealItemProps) {
  const groupEffects = useContext(RevealGroupContext);
  if (groupEffects === null && process.env.NODE_ENV !== "production") {
    console.warn('[motion] RevealItem은 <Reveal preset="group"> 안에서 사용해야 합니다.');
  }
  const effects = groupEffects ?? PRESET_EFFECTS.group;
  // 기본값(delay 생략): order 지연·stagger를 부모가 넘겨줍니다. delay를 넣으면 부모 값을 덮어쓰므로 주의합니다.
  const variants = buildVariants(effects, delay);
  const Tag = MOTION_TAGS[as];

  if (needsCrop(effects)) {
    // 바깥 요소도 variants를 받아야 부모의 stagger 순서에 포함됩니다.
    return (
      <Tag className={joinClass("overflow-hidden", className)} variants={{ hidden: {}, visible: {} }}>
        <motion.span
          className={joinClass("block", innerClassName)}
          variants={variants}
          {...(rest as HTMLMotionProps<"span">)}
        >
          {children}
        </motion.span>
      </Tag>
    );
  }

  return (
    <Tag className={className} variants={variants} {...rest}>
      {children}
    </Tag>
  );
}
