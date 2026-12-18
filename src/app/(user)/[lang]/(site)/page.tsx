import type { Metadata } from "next";
import { ContactBanner } from "@/components/user/ContactBanner";
import { AboutSection } from "@/components/user/main/AboutSection";
import { BusinessSection } from "@/components/user/main/BusinessSection";
import { EsgSection } from "@/components/user/main/EsgSection";
import { HeroSection } from "@/components/user/main/HeroSection";
import { NewsSection } from "@/components/user/main/NewsSection";
import { USER_ROUTES } from "@/constants/routes";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getMessages } from "@/lib/i18n/server";

// 제목은 루트 레이아웃의 기본값(LEESE)을 씁니다. 설명은 히어로 문구입니다.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages();
  return pageMetadata({ path: USER_ROUTES.home, description: t.home.hero.description });
}

// 메인 — Figma '홈페이지' > 메인 프레임. 페이지 제목(h1)은 HeroSection의 메인 카피입니다.
export default function HomePage() {
  return (
    <main id="main">
      <HeroSection />
      <BusinessSection />
      <AboutSection />
      <EsgSection />
      <NewsSection />
      <ContactBanner />
    </main>
  );
}
