import { Footer } from "@/components/user/Footer";
import { Header } from "@/components/user/Header";
import { getMessages } from "@/lib/i18n/server";

// 사용자 페이지 공통 틀 — 헤더 + 페이지 + 푸터
// - 모든 사용자 페이지는 이 폴더((site), 주소에는 나오지 않음) 안에 둡니다.
// - 없는 페이지(404, ../not-found.tsx)는 이 레이아웃 바깥에서 그려져 헤더·푸터가 없습니다(Figma '404').
// - Header는 fixed로 상단 비주얼 위에 겹칩니다. 상단 비주얼이 없는 페이지는 본문에 pt-header를 줍니다.
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const t = await getMessages();
  return (
    <>
      <Header text={{ ...t.header, nav: t.nav, home: t.common.homeLabel }} />
      {children}
      <Footer />
    </>
  );
}
