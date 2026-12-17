"use client";

/**
 * 뉴스 상세를 열면 조회수를 1 올립니다(화면에는 아무것도 그리지 않음).
 *   <NewsViewCounter id={post.id} />
 * - 같은 화면에서 한 번만 보냅니다(개발 모드의 effect 두 번 실행 포함).
 */
import { useEffect, useRef } from "react";

export function NewsViewCounter({ id }: { id: number }) {
  const sent = useRef<number | null>(null);

  useEffect(() => {
    if (sent.current === id) return;
    sent.current = id;
    fetch(`/api/news/${id}/view`, { method: "POST", keepalive: true }).catch(() => {});
  }, [id]);

  return null;
}
