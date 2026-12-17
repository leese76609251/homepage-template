import type { Metadata } from "next";
import { CompanyInfoSection } from "@/components/user/about/CompanyInfoSection";
import { HistorySection } from "@/components/user/about/HistorySection";
import { NumbersSection } from "@/components/user/about/NumbersSection";
import { OverviewSection } from "@/components/user/about/OverviewSection";
import { VisionSection } from "@/components/user/about/VisionSection";
import { ContactBanner } from "@/components/user/ContactBanner";
import { SubVisual } from "@/components/user/SubVisual";

export const metadata: Metadata = { title: "회사소개" };

// 회사소개 — Figma '회사소개' 프레임 (Sub Visual → Overview → Company Info → Numbers → Vision → History → Contact)
export default function AboutPage() {
  return (
    <main id="main">
      <SubVisual title="회사소개" description="산업의 내일을 함께 만드는 신뢰의 파트너, LEESE를 소개합니다." />
      <OverviewSection />
      <CompanyInfoSection />
      <NumbersSection />
      <VisionSection />
      <HistorySection />
      <ContactBanner />
    </main>
  );
}
