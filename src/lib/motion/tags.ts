/**
 * MotionScope·Reveal에서 쓸 수 있는 태그 목록과 motion 요소 맵
 * 렌더링 중에 motion[tag]를 만들지 않도록 모듈 범위에서 한 번만 만듭니다. (React Compiler 규칙)
 */
import { motion } from "motion/react";

export const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  aside: motion.aside,
  main: motion.main,
  figure: motion.figure,
  ul: motion.ul,
  ol: motion.ol,
  dl: motion.dl,
  li: motion.li,
  p: motion.p,
  span: motion.span,
  a: motion.a,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
} as unknown as Record<string, typeof motion.div>;

export type MotionTagName =
  | "div" | "section" | "article" | "header" | "footer" | "aside" | "main" | "figure"
  | "ul" | "ol" | "dl" | "li" | "p" | "span" | "a"
  | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
