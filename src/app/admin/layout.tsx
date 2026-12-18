import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/app/fonts";
import "@/app/globals.css";
import { SmoothScroll } from "@/components/common/SmoothScroll";

// 관리자 영역 공통 설정: 검색엔진 노출 차단
export const metadata: Metadata = {
  title: {
    default: "관리자",
    template: "%s | LEESE 관리자",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 관리자 루트 레이아웃. 관리자 화면은 한국어만 씁니다. (사용자 페이지는 app/(user)/[lang]/layout.tsx)
export default function AdminRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={fontVariables}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
