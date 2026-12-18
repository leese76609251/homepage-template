"use client";

/**
 * 서비스소개 분야 탭 + Services 영역 — Figma '서비스소개 - 분야 탭' > Sub Tab · Services
 *
 *   <ServiceExplorer fields={getServiceFields(t.fields)} label={t.fieldsLabel} initialFieldId="energy" />
 *
 * - 탭 줄은 헤더 바로 아래에 붙는 sticky입니다. 이 컴포넌트(= Services 영역) 안에서만 붙어 있고, Services가 끝나면 함께 올라갑니다.
 * - 탭을 누르면 페이지 이동 없이 Services 내용만 해당 분야로 바뀝니다(데이터: constants/services.ts + messages의 services).
 * - 주소의 ?field= 도 함께 바꿔(history.replaceState) 새로고침·공유 시 같은 분야가 열립니다.
 * - 탭이 붙어 있는 상태(Services 중간)에서 바꾸면, 새 분야를 처음부터 읽도록 Services 시작 위치로 스크롤합니다.
 * - Services는 분야가 바뀌면 다시 그려지며 fade-in 되고, 안쪽 블록 애니메이션도 처음부터 다시 재생됩니다.
 * - 접근성: tablist/tab/tabpanel. 키보드 ←/→·Home/End로 탭을 옮기면 바로 전환됩니다.
 */
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import type { ServiceField, ServiceFieldId } from "@/constants/services";
import { cn } from "@/lib/cn";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { ServiceContent } from "./ServiceContent";

interface ServiceExplorerProps {
  /** 탭 순서대로 놓인 분야 목록 */
  fields: readonly ServiceField[];
  /** 탭 목록의 이름 (스크린 리더용) */
  label: string;
  /** 처음 선택할 분야 id (페이지의 ?field= 값) */
  initialFieldId: ServiceFieldId;
}

export function ServiceExplorer({ fields, label, initialFieldId }: ServiceExplorerProps) {
  const [fieldId, setFieldId] = useState(initialFieldId);
  const rootRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const activeIndex = fields.findIndex((item) => item.id === fieldId);
  const field = fields[activeIndex];
  const last = fields.length - 1;

  const select = (index: number, focus = false) => {
    const next = fields[index];
    if (!next) return;
    setFieldId(next.id);
    if (focus) tabRefs.current[index]?.focus({ preventScroll: true });
    scrollToStart();
    const url = new URL(window.location.href);
    url.searchParams.set("field", next.id);
    window.history.replaceState(window.history.state, "", url);
  };

  /** 탭 줄이 헤더 아래에 붙어 있을 때만 Services 시작 위치(탭 줄이 막 붙는 지점)로 올립니다. */
  const scrollToStart = () => {
    const root = rootRef.current;
    if (!root) return;
    const headerHeight = parseFloat(getComputedStyle(root).getPropertyValue("--spacing-header")) || 0;
    if (root.getBoundingClientRect().top >= headerHeight) return; // 아직 붙기 전: 그대로 둡니다.
    if (lenis) lenis.scrollTo(root, { offset: -headerHeight, duration: 0.6 });
    else window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - headerHeight });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key], true);
  };

  const panelId = `${baseId}-panel`;
  const tabId = (index: number) => `${baseId}-tab-${index}`;

  return (
    <div ref={rootRef}>
      {/* Sub Tab: 헤더 아래 sticky (z-40: 헤더 z-50보다 아래).
          스크롤 없이 한 줄에 들어가도록 모바일은 4칸을 똑같이 나누고(flex-1), md부터 Figma처럼 가운데 정렬합니다.
          overflow를 주지 않습니다: 선택 밑줄(-bottom-px)이 밖으로 1px 나와 스크롤이 생기기 때문입니다. */}
      <div className="sticky top-header z-40 border-b border-default bg-default">
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="flex justify-center px-2 sm:px-gutter md:gap-4 lg:gap-8"
        >
          {fields.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={tabId(index)}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                className={cn(
                  "relative min-w-0 flex-1 px-0.5 py-4 text-label-s whitespace-nowrap transition-colors duration-300 sm:text-label-m md:flex-none md:px-6 md:py-5 lg:px-8 lg:py-6 lg:text-label-l",
                  "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-(--border-color-strong) after:transition-opacity after:duration-300",
                  selected ? "text-primary after:opacity-100" : "text-tertiary after:opacity-0 hover:text-secondary",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Services: 분야가 바뀌면 key로 다시 그려 fade-in + 블록 애니메이션 재생 */}
      <motion.div
        key={field.id}
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(activeIndex)}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : MOTION_DURATION, ease: MOTION_EASE }}
      >
        <ServiceContent field={field} />
      </motion.div>
    </div>
  );
}
