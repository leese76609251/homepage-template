"use client";

/**
 * 관리자 표의 체크박스 선택 상태 (문의·게시물 목록 공용)
 *
 *   const sel = useTableSelection(items.map((item) => item.id));
 *   <CheckboxBox ref={sel.allRef} checked={sel.allChecked} onChange={sel.toggleAll} />   전체 선택(일부면 '-' 표시)
 *   <CheckboxBox checked={sel.isSelected(id)} onChange={() => sel.toggle(id)} />
 *   sel.selected / sel.clear()
 *
 * 목록이 바뀌면(페이지·필터 이동) 부모가 표의 key를 바꿔 선택을 비웁니다.
 */
import { useEffect, useRef, useState } from "react";

export function useTableSelection(ids: number[]) {
  const [selected, setSelected] = useState<number[]>([]);
  const allRef = useRef<HTMLInputElement>(null);

  const allChecked = ids.length > 0 && selected.length === ids.length;
  const someChecked = selected.length > 0 && !allChecked;

  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = someChecked;
  }, [someChecked]);

  return {
    selected,
    allRef,
    allChecked,
    isSelected: (id: number) => selected.includes(id),
    toggle: (id: number) => setSelected((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id])),
    toggleAll: () => setSelected(allChecked ? [] : ids),
    /** 지운 항목을 선택에서 뺍니다. 인자가 없으면 모두 비웁니다. */
    clear: (removed?: number[]) => setSelected((prev) => (removed ? prev.filter((id) => !removed.includes(id)) : [])),
  };
}
