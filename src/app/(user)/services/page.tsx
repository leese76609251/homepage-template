import type { Metadata } from "next";
import { ContactBanner } from "@/components/user/ContactBanner";
import { IntroSection } from "@/components/user/services/IntroSection";
import { ProcessSection } from "@/components/user/services/ProcessSection";
import { ServiceExplorer } from "@/components/user/services/ServiceExplorer";
import { SubVisual } from "@/components/user/SubVisual";
import { getServiceField } from "@/constants/services";

export const metadata: Metadata = { title: "서비스소개" };

// 서비스소개 — Figma '서비스소개 - 분야 탭' (Sub Visual → Intro → Sub Tab · Services → Process → Contact)
// ?field=energy 처럼 분야를 지정해 열 수 있습니다(메인 사업 분야 카드 링크). 없거나 잘못된 값이면 첫 분야입니다.
export default async function ServicesPage({ searchParams }: PageProps<"/services">) {
  const { field } = await searchParams;
  return (
    <main id="main">
      <SubVisual title="서비스소개" description="산업 전반을 아우르는 LEESE의 통합 솔루션을 소개합니다." />
      <IntroSection />
      <ServiceExplorer initialFieldId={getServiceField(field).id} />
      <ProcessSection />
      <ContactBanner />
    </main>
  );
}
