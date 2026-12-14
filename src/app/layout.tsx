import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

// 기본 폰트: Noto Sans KR (Figma Text Styles: Regular 400 / Medium 500 / Bold 700)
const notoSansKr = Noto_Sans_KR({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
  display: "swap",
  preload: false, // 한글 글리프는 unicode-range로 필요한 조각만 내려받습니다.
});

export const metadata: Metadata = {
  title: {
    default: "LEESE",
    template: "%s | LEESE",
  },
  description: "산업 전반을 아우르는 LEESE의 통합 솔루션",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body>{children}</body>
    </html>
  );
}
