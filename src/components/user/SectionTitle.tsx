/**
 * 섹션 제목 묶음 — Figma 'Section Title' (Eyebrow + Title + Description)
 *
 *   <SectionTitle id="business-title" eyebrow="BUSINESS" title={"산업의 기반을 만드는\nLEESE의 사업 분야"} />
 *
 * - title의 '\n'은 줄바꿈으로 표시됩니다(Figma의 Shift+Enter와 동일).
 * - theme="dark": 어두운 배경용 색상. id는 섹션의 aria-labelledby에 연결합니다.
 * - Figma에서 Section Title 자체에 'preset: group'이 달린 경우: staggered를 켜고 Reveal group으로 감쌉니다.
 *   제목 묶음(Eyebrow+Title) → 설명 순서로 0.1s 간격 재생됩니다.
 *   <Reveal preset="group" order={1}><SectionTitle staggered … /></Reveal>
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { RevealItem } from "@/lib/motion";

export interface SectionTitleProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  theme?: "light" | "dark";
  /** 제목 태그 (기본 h2). Sub Visual이 없는 페이지의 첫 제목은 h1로 지정합니다. */
  as?: "h1" | "h2" | "h3";
  id?: string;
  /** 제목 묶음·설명을 group 자식(RevealItem)으로 만듭니다. Reveal preset="group" 안에서만 사용 */
  staggered?: boolean;
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  theme = "light",
  as: Heading = "h2",
  id,
  staggered = false,
  className,
}: SectionTitleProps) {
  const dark = theme === "dark";
  const Part = staggered ? RevealItem : "div";
  const descriptionClass = cn(
    "max-w-[560px] text-body-s md:text-body-m",
    dark ? "text-inverse-secondary" : "text-secondary",
  );
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Part className="flex flex-col gap-3 lg:gap-4">
        <p className={cn("text-eyebrow", dark ? "text-inverse-secondary" : "text-accent")}>{eyebrow}</p>
        <Heading
          id={id}
          className={cn(
            "text-heading-4 whitespace-pre-line md:text-heading-3 lg:text-heading-2",
            dark ? "text-inverse" : "text-primary",
          )}
        >
          {title}
        </Heading>
      </Part>
      {description &&
        (staggered ? (
          <RevealItem as="p" className={descriptionClass}>
            {description}
          </RevealItem>
        ) : (
          <p className={descriptionClass}>{description}</p>
        ))}
    </div>
  );
}
