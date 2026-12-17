import type { Metadata } from "next";
import { GoalsSection } from "@/components/user/esg/GoalsSection";
import { IntroSection } from "@/components/user/esg/IntroSection";
import { ReportSection } from "@/components/user/esg/ReportSection";
import { StrategySection } from "@/components/user/esg/StrategySection";
import { SubVisual } from "@/components/user/SubVisual";

export const metadata: Metadata = { title: "ESG" };

// ESG — Figma 'ESG' 프레임 (Sub Visual → Intro → Strategy → Goals → Report). Contact Banner는 없습니다.
// 이미지 출처: public/images/esg/ (Unsplash License, 무료·상업적 사용 가능, 출처 표기 불필요)
//   sub-visual.jpg  https://unsplash.com/photos/H0lLrKGq6N0 (Dmitry Spravko)
//   environment.jpg https://unsplash.com/photos/PU2tTsTDMuE
//   social.jpg      https://unsplash.com/photos/bIp_G2qoP3Q (Vitaly Gariev)
//   governance.jpg  https://unsplash.com/photos/7z671yqV3JE (Boris Stefanik)
export default function EsgPage() {
  return (
    <main id="main">
      <SubVisual
        title="ESG"
        description="환경·사회·지배구조 전 영역에서 지속 가능한 가치를 만들어 갑니다."
        image="/images/esg/sub-visual.webp"
      />
      <IntroSection />
      <StrategySection />
      <GoalsSection />
      <ReportSection />
    </main>
  );
}
