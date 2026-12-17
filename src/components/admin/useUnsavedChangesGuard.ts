"use client";

/**
 * 저장하지 않은 변경이 있을 때 페이지를 떠나기 전에 확인합니다.
 *   useUnsavedChangesGuard(dirty);
 *
 * - 새로고침·창 닫기·주소 직접 입력: 브라우저 기본 확인 창(beforeunload)
 * - 사이트 안 링크(사이드바·취소 버튼 등): 확인 창에서 '취소'를 누르면 이동하지 않습니다.
 * - 브라우저 '뒤로 가기'는 막지 않습니다(브라우저가 취소를 지원하지 않음).
 */
import { useEffect } from "react";

const MESSAGE = "저장하지 않은 변경 사항이 있습니다. 이 페이지를 나갈까요?";

export function useUnsavedChangesGuard(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    // 캡처 단계에서 먼저 받아, 취소하면 Next.js Link의 이동까지 막습니다.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element | null)?.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank" || link.hasAttribute("download")) return;
      if (link.origin !== location.origin || link.href === location.href) return;
      if (!window.confirm(MESSAGE)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    window.addEventListener("beforeunload", onBeforeUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty]);
}
