import { Footer } from "@/components/user/Footer";
import { Header } from "@/components/user/Header";

// 사용자 페이지 공통 레이아웃
// - Header는 fixed로 상단 비주얼 위에 겹칩니다. 상단 비주얼이 없는 페이지는 본문에 pt-header를 줍니다.
// - 각 페이지의 <main id="main">이 '본문 바로가기' 대상입니다.
// 스무스 스크롤(Lenis)은 루트 레이아웃의 SmoothScroll에서 전체 페이지에 적용됩니다.
export default function UserLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-60 rounded-lg bg-inverse px-4 py-3 text-label-m text-inverse focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        본문 바로가기
      </a>
      <Header />
      {children}
      <Footer />
    </>
  );
}
