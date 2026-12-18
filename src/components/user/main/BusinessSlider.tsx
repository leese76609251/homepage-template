"use client";

/**
 * 사업 분야 카드 슬라이더 — 무한 루프 + 자동재생 (Motion 자체 제작)
 *
 * - 가운데(활성) 카드만 크게 펼쳐 설명·링크를 보여주고, 양옆 카드는 제목만 표시합니다.
 * - 무한 루프: 복제 슬라이드 없이 '가상 인덱스(active ± SIDE_SLOTS)'를 렌더링하고,
 *   key를 가상 인덱스로 두어 Motion layout 애니메이션이 위치·크기 변화를 이어서 처리합니다.
 * - 자동재생은 화면 밖·마우스 오버·포커스·'동작 줄이기' 설정에서 멈춥니다.
 * - 좌우 스와이프(드래그)로 이동, 옆 카드를 클릭하면 그 카드가 가운데로 옵니다.
 * - 가운데 카드는 카드 전체가 링크입니다(item.href). 스와이프한 직후의 클릭은 무시해 의도치 않은 이동을 막습니다.
 * - 마우스를 올리면 이미지가 살짝 확대되고, 가운데 카드는 '자세히 보기' 화살표가 오른쪽으로 움직입니다.
 */
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, type PanInfo } from "motion/react";
import { Icon } from "@/components/common/Icon";
import { LocaleLink } from "@/components/common/LocaleLink";
import { cn } from "@/lib/cn";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER, Reveal, RevealItem, getOrderDelay } from "@/lib/motion";

export interface BusinessItem {
  title: string;
  description: string;
  image: string;
  href: string;
}

/** 자동재생 간격(ms) */
const AUTOPLAY_DELAY = 4000;
/** 가운데 기준 좌우로 렌더링할 카드 수. 화면 밖 카드까지 포함해야 들어오고 나가는 움직임이 자연스럽습니다. */
const SIDE_SLOTS = 3;
/** 스와이프로 인정할 최소 이동 거리(px) */
const SWIPE_THRESHOLD = 50;
/** 카드 모서리 (rounded-2xl). layout 애니메이션 중 왜곡되지 않도록 style로 지정합니다. */
const CARD_RADIUS = 16;

const ACTIVE_SIZE = "h-[52vw] w-[80vw] md:h-[340px] md:w-[600px] lg:h-[460px] lg:w-[818px]";
const SIDE_SIZE = "h-[40vw] w-[54vw] md:h-[240px] md:w-[320px] lg:h-[315px] lg:w-[420px]";

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** 화면 문구. moreLabel·selectLabel의 {title}은 카드 제목으로 바뀝니다(스크린 리더용). */
interface BusinessSliderText {
  label: string;
  more: string;
  moreLabel: string;
  selectLabel: string;
}

interface BusinessSliderProps {
  items: BusinessItem[];
  text: BusinessSliderText;
  /** 등장 애니메이션 order (섹션 기준) */
  order?: number;
}

export function BusinessSlider({ items, text, order = 1 }: BusinessSliderProps) {
  const [active, setActive] = useState(0); // 가상 인덱스(무한히 증가·감소)
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef);
  const reduceMotion = useReducedMotion();
  const count = items.length;

  const paused = hovered || focused || !inView || !!reduceMotion || count < 2;

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setActive((a) => a + 1), AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  // 스와이프로 끝난 포인터 동작은 클릭(링크 이동·카드 선택)으로 처리하지 않습니다.
  const pannedRef = useRef(false);
  const handleClickCapture = (event: MouseEvent) => {
    if (!pannedRef.current) return;
    pannedRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handlePanEnd = (_: PointerEvent, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_THRESHOLD) setActive((a) => a + 1);
    else if (info.offset.x >= SWIPE_THRESHOLD) setActive((a) => a - 1);
  };

  const layoutTransition = { layout: { duration: reduceMotion ? 0 : MOTION_DURATION, ease: MOTION_EASE } };
  const slots = Array.from({ length: SIDE_SLOTS * 2 + 1 }, (_, i) => active - SIDE_SLOTS + i);

  if (count === 0) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={text.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <Reveal
        as="ul"
        preset="group"
        order={order}
        onPointerDownCapture={() => (pannedRef.current = false)}
        onPanStart={() => (pannedRef.current = true)}
        onPanEnd={handlePanEnd}
        onClickCapture={handleClickCapture}
        className="flex touch-pan-y items-center justify-center gap-4 select-none md:gap-6"
      >
        {slots.map((slot) => {
          const offset = slot - active;
          const isActive = offset === 0;
          const item = items[mod(slot, count)];
          // 가운데와 바로 옆 카드만 보조기술·키보드에 노출합니다(나머지는 화면 가장자리/밖 복제 위치).
          const hidden = Math.abs(offset) > 1;
          // group 순차 재생은 '보이는 카드' 기준: 가장 왼쪽(-2)부터 0.1s 간격. 화면 밖(±3)은 양 끝 카드와 함께 재생합니다.
          const revealDelay = getOrderDelay(order) + Math.min(Math.max(offset + 2, 0), 4) * MOTION_STAGGER;

          return (
            <RevealItem
              as="li"
              key={slot}
              delay={revealDelay}
              layout
              transition={layoutTransition}
              style={{ borderRadius: CARD_RADIUS }}
              inert={hidden}
              aria-hidden={hidden || undefined}
              aria-current={isActive || undefined}
              className={cn("group relative shrink-0 overflow-hidden", isActive ? ACTIVE_SIZE : SIDE_SIZE)}
            >
              <BusinessCard
                item={item}
                text={text}
                active={isActive}
                transition={layoutTransition}
                onSelect={() => setActive(slot)}
              />
            </RevealItem>
          );
        })}
      </Reveal>
    </div>
  );
}

interface BusinessCardProps {
  item: BusinessItem;
  text: BusinessSliderText;
  active: boolean;
  transition: { layout: { duration: number; ease: typeof MOTION_EASE } };
  onSelect: () => void;
}

function BusinessCard({ item, text, active, transition, onSelect }: BusinessCardProps) {
  return (
    <>
      {/* 이미지·그라데이션도 layout으로 보정해야 카드 크기가 바뀌는 동안 늘어나 보이지 않습니다. */}
      <motion.div layout transition={transition} className="absolute inset-0">
        <Image
          src={item.image}
          alt=""
          fill
          draggable={false}
          sizes="(min-width: 1024px) 818px, (min-width: 768px) 600px, 80vw"
          className="object-cover transition-transform duration-500 ease-motion group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/5 to-black/70" />
      </motion.div>

      <motion.div
        layout="position"
        transition={transition}
        className={cn(
          "absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-inverse lg:gap-4",
          active ? "md:p-10 lg:p-12" : "lg:p-8",
        )}
      >
        <h3 className="text-title-1 lg:text-heading-4">{item.title}</h3>
        <AnimatePresence initial={false}>
          {active && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: transition.layout.duration, ease: MOTION_EASE }}
              className="flex flex-col items-start gap-3 overflow-hidden lg:gap-4"
            >
              <p className="hidden text-body-s text-inverse-secondary sm:block">{item.description}</p>
              {/* 표시용 문구: 실제 링크는 아래 카드 전체를 덮는 LocaleLink입니다. */}
              <span aria-hidden className="inline-flex items-center gap-2 text-label-m">
                {text.more}
                <Icon
                  name="arrow_forward"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-has-focus-visible:translate-x-1"
                />
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {active ? (
        <LocaleLink
          href={item.href}
          draggable={false}
          className="absolute inset-0 rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <span className="sr-only">{text.moreLabel.replace("{title}", item.title)}</span>
        </LocaleLink>
      ) : (
        <button
          type="button"
          onClick={onSelect}
          className="absolute inset-0 cursor-pointer"
          aria-label={text.selectLabel.replace("{title}", item.title)}
        />
      )}
    </>
  );
}
