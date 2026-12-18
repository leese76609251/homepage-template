/**
 * 웹폰트 — 사용자·관리자 루트 레이아웃이 함께 씁니다.
 *   <html className={fontVariables}>
 */
import { Noto_Sans_KR } from "next/font/google";
import localFont from "next/font/local";

// 기본 폰트: Noto Sans KR (Figma Text Styles: Regular 400 / Medium 500 / Bold 700)
const notoSansKr = Noto_Sans_KR({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
  display: "swap",
  preload: false, // 한글 글리프는 unicode-range로 필요한 조각만 내려받습니다.
});

// 제목 폰트: NEXON Lv1 Gothic (Figma Text Styles: Display/1, Heading/1~4 모두 Bold 700)
// 파일: src/app/fonts (설치본 TTF → woff2 변환). 사용: font-heading 또는 text-display-*, text-heading-*
const nexonLv1Gothic = localFont({
  src: [{ path: "./NEXONLv1Gothic-Bold.woff2", weight: "700", style: "normal" }],
  variable: "--font-nexon-lv1-gothic",
  display: "swap",
  preload: false, // 한글 전체 글리프(약 400KB)라 첫 화면 리소스와 경쟁하지 않도록 미리 받지 않습니다.
});

export const fontVariables = `${notoSansKr.variable} ${nexonLv1Gothic.variable}`;
