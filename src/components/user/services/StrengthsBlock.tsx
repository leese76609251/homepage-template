"use client";

/**
 * 서비스소개 > Services > Strengths — Figma 'Strengths' (제목 + 아코디언 | 이미지)
 *
 * - 아코디언은 항상 한 항목만 열려 있습니다. 다른 항목을 누르면 그 항목이 열리고 나머지는 접힙니다.
 *   (열린 항목의 이미지를 오른쪽에 보여 주므로, 모두 접힌 상태는 두지 않습니다.)
 * - 오른쪽 이미지는 열린 항목의 이미지로 fade 전환됩니다(이미지를 겹쳐 두고 opacity만 바꿈).
 * - 펼침·접힘과 이미지 전환은 사용자 조작에 바로 반응하도록 0.3s입니다.
 * - 애니메이션(Figma 주석): trigger scope, 제목 group order 1 → 아코디언 group order 2 · 이미지 single order 2
 * - 너비는 레이아웃 그리드: 왼쪽 5칸, 1칸 띄우고 이미지 6칸
 */
import { useId, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/common/Icon";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { SectionTitle } from "@/components/user/SectionTitle";
import type { ServiceBlockItem } from "@/constants/services";
import { cn } from "@/lib/cn";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

interface StrengthsBlockProps {
  /** 제목 id (섹션 aria-labelledby) */
  id: string;
  title: string;
  items: readonly ServiceBlockItem[];
}

export function StrengthsBlock({ id, title, items }: StrengthsBlockProps) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <MotionScope aria-labelledby={id} className="grid-layout items-start gap-y-10 md:gap-y-12">
      <div className="col-span-full flex flex-col gap-8 lg:col-span-5 lg:gap-12">
        <Reveal preset="group" order={1}>
          <SectionTitle staggered as="h3" id={id} eyebrow="STRENGTH" title={title} />
        </Reveal>

        <Reveal as="ul" preset="group" order={2} className="border-t border-strong">
          {items.map((item, index) => {
            const expanded = index === open;
            const buttonId = `${baseId}-button-${index}`;
            const bodyId = `${baseId}-body-${index}`;
            return (
              <RevealItem as="li" key={item.title} className="border-b border-default">
                <h4>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={expanded}
                    aria-controls={bodyId}
                    onClick={() => setOpen(index)}
                    className={cn(
                      "flex w-full items-center gap-4 pt-5 text-left transition-[padding] duration-300 ease-motion md:pt-6 lg:pt-8",
                      // 열리면 아래 여백을 12px로 줄이고 그 자리에 설명이 이어집니다(Figma 제목–설명 간격 12px).
                      expanded ? "pb-3" : "pb-5 md:pb-6 lg:pb-8",
                    )}
                  >
                    <span className="w-6 shrink-0 text-label-m text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <span
                      className={cn(
                        "flex-1 text-title-2 transition-colors duration-300 md:text-title-1",
                        expanded ? "text-primary" : "text-tertiary hover:text-secondary",
                      )}
                    >
                      {item.title}
                    </span>
                    <Icon
                      name="expand_more"
                      className={cn(
                        "size-6 shrink-0 text-secondary transition-transform duration-300 ease-motion",
                        expanded && "rotate-180",
                      )}
                    />
                  </button>
                </h4>
                {/* 높이 0 ↔ 내용 높이: grid-rows 0fr → 1fr 전환 */}
                <div
                  id={bodyId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!expanded}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-motion",
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pl-10 text-body-s text-secondary md:pb-6 lg:pb-8">{item.description}</p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>

      {/* 열린 항목의 이미지: 모두 겹쳐 두고 열린 것만 보이게 */}
      <Reveal order={2} className="col-span-full lg:col-span-6 lg:col-start-7">
        <div className="relative aspect-6/5 overflow-hidden rounded-2xl">
          {items.map((item, index) => (
            <div
              key={item.title}
              aria-hidden={index !== open}
              className={cn(
                "absolute inset-0 transition-opacity duration-300 ease-motion",
                index === open ? "opacity-100" : "opacity-0",
              )}
            >
              {item.image ? (
                <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              ) : (
                <ImagePlaceholder label={item.imageLabel} className="size-full" />
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </MotionScope>
  );
}
