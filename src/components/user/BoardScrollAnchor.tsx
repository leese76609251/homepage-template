"use client";

/**
 * 게시판 목록이 바뀔 때(탭·검색·페이지 이동) 목록 시작 위치로 스크롤합니다.
 *
 *   <BoardScrollAnchor targetId="news-board" watch={`${category}|${query}|${page}`} />
 *
 * - 링크·검색은 scroll={false}로 이동하고, 이 컴포넌트가 watch 값이 바뀔 때만 스크롤을 맡습니다.
 * - 대상(targetId)의 윗변이 헤더 아래로 보이고 있으면 그대로 둡니다(탭을 누른 위치 유지).
 *   목록 아래쪽(페이지네이션 등)에서 바꿨을 때만 대상이 헤더 바로 아래에 오도록 올립니다.
 * - 처음 열 때(새로고침·직접 진입)는 스크롤하지 않습니다.
 */
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";

export interface BoardScrollAnchorProps {
  targetId: string;
  /** 목록 조건을 하나로 이은 값. 바뀔 때마다 스크롤 여부를 판단합니다. */
  watch: string;
}

export function BoardScrollAnchor({ targetId, watch }: BoardScrollAnchorProps) {
  const lenis = useLenis();
  const previous = useRef(watch);

  useEffect(() => {
    if (previous.current === watch) return;
    previous.current = watch;

    const target = document.getElementById(targetId);
    if (!target) return;
    const headerHeight = parseFloat(getComputedStyle(target).getPropertyValue("--spacing-header")) || 0;
    const top = target.getBoundingClientRect().top;
    if (top >= headerHeight - 1) return;
    // 요소 대신 절대 위치(숫자)로 넘깁니다: 요소를 넘기면 scroll-margin 등이 더해져 위치가 어긋납니다.
    const destination = top + window.scrollY - headerHeight;
    if (lenis) lenis.scrollTo(destination, { duration: 0.6 });
    else window.scrollTo({ top: destination });
  }, [watch, targetId, lenis]);

  return null;
}
