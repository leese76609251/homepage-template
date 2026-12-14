/**
 * 애니메이션 프리셋 진입점
 *
 * import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
 *
 * <MotionScope className="py-section px-gutter">              ← 트리거: 섹션
 *   <Reveal effect="up-crop" order={1} as="h2">제목</Reveal>
 *   <Reveal preset="single" order={2} as="p">설명</Reveal>
 *   <Reveal preset="group" order={3} as="ul" className="grid gap-6 md:grid-cols-3">
 *     <RevealItem as="li">카드 1</RevealItem>
 *     <RevealItem as="li">카드 2</RevealItem>
 *   </Reveal>
 * </MotionScope>
 *
 * marquee는 CSS 전용입니다 → styles/motion.css
 */
export { MotionScope, MotionScopeContext } from "./MotionScope";
export { Reveal, RevealItem } from "./Reveal";
export type { RevealProps, RevealItemProps } from "./Reveal";
export type { MotionScopeProps } from "./MotionScope";
export type { MotionTagName } from "./tags";
export * from "./config";
export * from "./effects";
