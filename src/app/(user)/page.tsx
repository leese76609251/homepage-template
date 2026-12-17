import { ContactBanner } from "@/components/user/ContactBanner";
import { AboutSection } from "@/components/user/main/AboutSection";
import { BusinessSection } from "@/components/user/main/BusinessSection";
import { EsgSection } from "@/components/user/main/EsgSection";
import { HeroSection } from "@/components/user/main/HeroSection";
import { NewsSection } from "@/components/user/main/NewsSection";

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
