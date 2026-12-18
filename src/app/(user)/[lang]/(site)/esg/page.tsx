import type { Metadata } from "next";
import { GoalsSection } from "@/components/user/esg/GoalsSection";
import { IntroSection } from "@/components/user/esg/IntroSection";
import { ReportSection } from "@/components/user/esg/ReportSection";
import { StrategySection } from "@/components/user/esg/StrategySection";
import { SubVisual } from "@/components/user/SubVisual";
import { USER_ROUTES } from "@/constants/routes";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages();
  return pageMetadata({ path: USER_ROUTES.esg, title: t.nav.esg, description: t.esg.description });
}

// ESG — Figma 'ESG' 프레임 (Sub Visual → Intro → Strategy → Goals → Report). Contact Banner는 없습니다.
// 이미지 출처: public/images/esg/ (Unsplash License, 무료·상업적 사용 가능, 출처 표기 불필요)
//   sub-visual.jpg  https://unsplash.com/photos/H0lLrKGq6N0 (Dmitry Spravko)
//   environment.jpg https://unsplash.com/photos/PU2tTsTDMuE
//   social.jpg      https://unsplash.com/photos/bIp_G2qoP3Q (Vitaly Gariev)
//   governance.jpg  https://unsplash.com/photos/7z671yqV3JE (Boris Stefanik)
export default async function EsgPage() {
  const { nav, esg: t } = await getMessages();
  return (
    <main id="main">
      <SubVisual
        title={nav.esg}
        description={t.description}
        image="/images/esg/sub-visual.webp"
      />
      <IntroSection />
      <StrategySection />
      <GoalsSection />
      <ReportSection />
    </main>
  );
}
