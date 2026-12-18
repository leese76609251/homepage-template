import type { Metadata } from "next";
import { CompanyInfoSection } from "@/components/user/about/CompanyInfoSection";
import { HistorySection } from "@/components/user/about/HistorySection";
import { NumbersSection } from "@/components/user/about/NumbersSection";
import { OverviewSection } from "@/components/user/about/OverviewSection";
import { VisionSection } from "@/components/user/about/VisionSection";
import { ContactBanner } from "@/components/user/ContactBanner";
import { USER_ROUTES } from "@/constants/routes";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages();
  return pageMetadata({ path: USER_ROUTES.about, title: t.nav.about, description: t.about.description });
}

// 회사소개 — Figma '회사소개' 프레임 (Overview → Image → Company Info → Numbers → Vision → History → Contact)
// Sub Visual이 없는 페이지입니다: 헤더는 처음부터 Light(Header의 SOLID_ROUTES), h1은 Overview 제목이 겸합니다.
// 이미지 출처: public/images/about/ (Unsplash License, 무료·상업적 사용 가능, 출처 표기 불필요) — https://unsplash.com/photos/{ID}
//   overview.webp -ZkhOeL4RJ4
//   history-2026.webp A7wpn4Ll1g0
//   history-2023.webp t800tFf-tZA
//   history-2020.webp nhCPOp4A2Xo
//   history-2015.webp O1JwytnpaXI
//   history-2008.webp JlVqUaGW2A0
//   history-1998.webp I-_wYj9yOzw
export default function AboutPage() {
  return (
    <main id="main" className="pt-header">
      <OverviewSection />
      <CompanyInfoSection />
      <NumbersSection />
      <VisionSection />
      <HistorySection />
      <ContactBanner />
    </main>
  );
}
