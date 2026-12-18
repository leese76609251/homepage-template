"use client";

/**
 * 연혁 슬라이더 — Figma 회사소개 > History > Slider (Motion 자체 제작)
 *
 * - 모바일(md 미만): 연도가 가로로 놓입니다. 연도를 누르면 그 연도가 가운데로 이동하며 확대되고, 옆으로 밀어 다른 연도를 볼 수 있습니다.
 *   목록 양 끝에서는 빈 곳이 생기지 않게 끝에 맞춰 멈춥니다(첫 연도는 왼쪽, 마지막 연도는 오른쪽).
 * - 태블릿·PC: 연도가 세로로 놓입니다. Years 영역 위에서 마우스 휠을 굴리면 한 칸씩 연도가 바뀝니다(picker UI). 연도 클릭·위아래 드래그도 됩니다.
 *   첫·마지막 연도에서 같은 방향으로 계속 굴리면(잠시 멈춘 뒤) 페이지가 스크롤됩니다.
 *   세로 목록은 선택 연도를 항상 가운데에 두고, 선택 연도는 Active(확대)로 바뀝니다.
 * - 전환은 picker처럼 짧게(PICKER_DURATION) 반응하고, 이벤트 내용도 같은 시간 안에 fade-in 됩니다.
 *   (AGENTS.md 공통 0.8s는 스크롤 등장 효과 기준이라, 사용자 조작에 즉시 반응해야 하는 전환에는 적용하지 않습니다.)
 * - 접근성: 연도는 tab, 이벤트는 tabpanel입니다. 키보드 방향키·Home/End로 연도를 옮길 수 있습니다.
 * - 드래그는 마우스 기준입니다. 터치에서는 세로 스크롤을 막지 않도록 탭(클릭)으로 바꿉니다.
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import Image from "next/image";
import { animate, motion, useAnimate, useReducedMotion, type PanInfo } from "motion/react";
import { cn } from "@/lib/cn";
import { RevealItem } from "@/lib/motion";

export interface HistoryEntry {
  year: string;
  /** '\n'은 줄바꿈으로 표시됩니다. */
  title: string;
  description: string;
  /** 이미지 경로 (권장 1200×760 이상) */
  image: string;
}

/** 드래그로 연도를 넘길 최소 이동 거리(px) */
const DRAG_THRESHOLD = 40;
/** 연도 전환 시간(초)·곡선: picker처럼 빠르게 반응하고 부드럽게 멈춥니다. */
const PICKER_DURATION = 0.3;
const PICKER_EASE = "easeOut" as const;
/** 휠 한 칸으로 인정할 누적 이동량(px). 마우스 휠 한 칸(약 100)은 바로 넘어가고, 트랙패드는 조금 모아서 넘어갑니다. */
const WHEEL_THRESHOLD = 50;
/** 한 칸 넘긴 뒤 다음 칸까지 최소 간격(ms). 트랙패드 관성으로 여러 칸이 한꺼번에 넘어가지 않게 합니다. */
const WHEEL_COOLDOWN = 160;
/** 끝 연도에 도달한 직후 이 시간(ms) 동안은 휠을 계속 잡아 두어, 관성으로 페이지가 갑자기 내려가지 않게 합니다. */
const WHEEL_EDGE_HOLD = 400;

/** 연도를 가로로 놓는 화면(md 미만)인지. 아래 md: 클래스와 같은 기준입니다. */
const ROW_QUERY = "(width < 48rem)";
const subscribeRow = (callback: () => void) => {
  const media = window.matchMedia(ROW_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const getRow = () => window.matchMedia(ROW_QUERY).matches;
const getServerRow = () => false;

interface HistorySliderProps {
  /** 최신 연도가 먼저 오도록 내림차순으로 넘깁니다(Figma Year List 순서). */
  entries: readonly HistoryEntry[];
  /** 연도 목록의 이름 (스크린 리더용) */
  yearsLabel: string;
}

export function HistorySlider({ entries, yearsLabel }: HistorySliderProps) {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0); // 휠 핸들러에서 즉시 읽는 현재 값(렌더 전에도 최신)
  const row = useSyncExternalStore(subscribeRow, getRow, getServerRow);
  const yearsRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollAnimation = useRef<{ stop: () => void } | null>(null);
  const [listRef, animateList] = useAnimate<HTMLOListElement>();
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstLayout = useRef(true);
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const duration = reduceMotion ? 0 : PICKER_DURATION;
  const last = entries.length - 1;
  const current = entries[active];

  /** 선택 연도를 목록 영역 가운데로 옮깁니다. 세로 목록은 위치(y)를, 가로 목록은 스크롤을 움직입니다. */
  const center = useCallback(
    (animated: boolean) => {
      const item = itemRefs.current[active];
      if (!listRef.current || !item) return;
      const transition = animated ? { duration, ease: PICKER_EASE } : { duration: 0 };
      scrollAnimation.current?.stop();
      if (row) {
        const scroller = scrollerRef.current;
        if (!scroller) return;
        animateList(listRef.current, { y: 0 }, { duration: 0 });
        const max = scroller.scrollWidth - scroller.clientWidth;
        const left = Math.min(Math.max(item.offsetLeft + item.offsetWidth / 2 - scroller.clientWidth / 2, 0), max);
        scrollAnimation.current = animate(scroller.scrollLeft, left, {
          ...transition,
          onUpdate: (value) => (scroller.scrollLeft = value),
        });
        return;
      }
      animateList(listRef.current, { y: -(item.offsetTop + item.offsetHeight / 2) }, transition);
    },
    [active, animateList, duration, listRef, row],
  );

  // resize·폰트 로드 핸들러가 항상 최신 center를 쓰도록 보관합니다(핸들러를 다시 등록하지 않기 위해).
  const centerRef = useRef(center);

  // 연도가 바뀌면 이동(첫 렌더는 즉시). offsetTop은 layout 애니메이션의 transform 영향을 받지 않아 최종 위치 기준입니다.
  useLayoutEffect(() => {
    centerRef.current = center;
    center(!firstLayout.current);
    firstLayout.current = false;
  }, [center]);

  // 화면 크기(반응형 글자 크기)·웹폰트 로드로 높이가 바뀌면 즉시 다시 맞춥니다.
  // 한 번만 등록합니다. 연도 전환 때마다 다시 등록하면 fonts.ready가 즉시 실행돼 전환 애니메이션을 끊습니다.
  useEffect(() => {
    const recenter = () => centerRef.current(false);
    window.addEventListener("resize", recenter);
    document.fonts?.ready.then(recenter);
    return () => window.removeEventListener("resize", recenter);
  }, []);

  const select = (index: number, focus = false) => {
    const next = Math.min(Math.max(index, 0), last);
    activeRef.current = next;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  // 휠(세로 목록만): Years 영역에서 한 칸씩 넘깁니다. 넘길 수 있는 동안은 페이지 스크롤(Lenis 포함)을 막습니다.
  useEffect(() => {
    const el = yearsRef.current;
    if (!el || row) return;
    let acc = 0;
    let lastStep = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return; // 확대·가로 스크롤은 그대로
      const dir = Math.sign(event.deltaY);
      const now = performance.now();
      const atEdge = dir > 0 ? activeRef.current >= last : activeRef.current <= 0;
      if (atEdge && now - lastStep > WHEEL_EDGE_HOLD) {
        acc = 0;
        return; // 끝 연도: 페이지가 스크롤되도록 통과
      }
      event.preventDefault();
      event.stopPropagation(); // window에서 듣는 Lenis까지 가지 않게 합니다.
      if (atEdge) return;
      acc = Math.sign(acc) === dir ? acc + event.deltaY : event.deltaY;
      if (Math.abs(acc) < WHEEL_THRESHOLD || now - lastStep < WHEEL_COOLDOWN) return;
      acc = 0;
      lastStep = now;
      const next = activeRef.current + dir;
      activeRef.current = next;
      setActive(next);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [last, row]);

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    if (row) return; // 가로 목록은 기본 스크롤로 움직입니다.
    if (info.offset.y <= -DRAG_THRESHOLD) select(active + 1);
    else if (info.offset.y >= DRAG_THRESHOLD) select(active - 1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    const keys: Record<string, number> = {
      [row ? "ArrowRight" : "ArrowDown"]: active + 1,
      [row ? "ArrowLeft" : "ArrowUp"]: active - 1,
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
    <>
      {/* Years: 모바일은 가로로 스크롤, md부터 목록이 세로로 움직이는 영역. 위아래 끝은 흐리게 처리해 잘린 연도가 자연스럽게 보이게 합니다. */}
      <RevealItem ref={yearsRef} className="col-span-full flex flex-col gap-6 md:h-[360px] md:flex-row md:items-center md:justify-between md:gap-0 lg:col-span-4 lg:h-auto lg:self-stretch">
        <span aria-hidden className="text-caption text-tertiary">
          (YEARS)
        </span>
        <motion.div
          ref={scrollerRef}
          layoutScroll
          onPanEnd={onPanEnd}
          className="relative overflow-x-auto overflow-y-hidden [scrollbar-width:none] select-none md:h-full md:flex-1 md:cursor-grab md:overflow-hidden md:active:cursor-grabbing md:mask-y-from-85%"
        >
          <ol
            ref={listRef}
            role="tablist"
            aria-label={yearsLabel}
            aria-orientation={row ? "horizontal" : "vertical"}
            onKeyDown={onKeyDown}
            className="flex w-max items-end gap-4 md:absolute md:top-1/2 md:right-0 md:flex-col"
          >
            {entries.map((entry, index) => {
              const selected = index === active;
              return (
                <motion.li
                  key={entry.year}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  layout
                  transition={{ layout: { duration, ease: PICKER_EASE } }}
                  role="presentation"
                >
                  <button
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
                    // 선택 연도의 md:pr-6: 큰 글자의 오른쪽 끝이 영역 밖으로 잘리지 않게 여유를 둡니다.
                    className={cn(
                      "block transition-colors duration-300",
                      selected
                        ? "text-heading-2 text-primary md:pr-6 md:text-heading-1 lg:text-display-1"
                        : "text-title-2 text-tertiary hover:text-secondary",
                    )}
                  >
                    {entry.year}
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </motion.div>
      </RevealItem>

      {/* Events */}
      <RevealItem className="col-span-full flex flex-col gap-6 lg:col-span-7 lg:col-start-6 lg:gap-8">
        <span aria-hidden className="text-caption text-tertiary">
          (EVENTS)
        </span>
        <motion.div
          key={current.year}
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId(active)}
          tabIndex={0}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration, ease: PICKER_EASE }}
          className="flex flex-col gap-6 lg:gap-8"
        >
          <div className="flex flex-col gap-3 lg:gap-4">
            {/* 연도마다 줄 수가 달라도 높이가 흔들리지 않도록 제목 2줄·설명 2줄(모바일 3줄)을 확보합니다. */}
            <h3 className="min-h-[2lh] text-title-1 whitespace-pre-line text-primary md:text-heading-4">
              {current.title}
            </h3>
            <p className="min-h-[3lh] text-body-m text-secondary md:min-h-[2lh]">{current.description}</p>
          </div>
        </motion.div>
        {/* 연도별 이미지: 모두 겹쳐 두고 선택 연도만 보이게(전환할 때 빈 화면이 보이지 않도록) */}
        <div className="relative aspect-3/2 overflow-hidden rounded-2xl lg:aspect-auto lg:h-[380px]">
          {entries.map((entry, index) => (
            <Image
              key={entry.year}
              src={entry.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-300 ease-motion motion-reduce:transition-none",
                index === active ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
      </RevealItem>
    </>
  );
}
