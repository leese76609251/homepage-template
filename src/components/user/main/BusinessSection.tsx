/**
 * 메인 사업 분야 — Figma 메인 > Business
 * 카드 데이터는 BUSINESS_ITEMS만 수정합니다. href는 서비스소개의 해당 분야 탭으로 연결합니다. 순서대로 슬라이드되며 첫 항목이 처음 가운데에 옵니다.
 */
import { Button } from "@/components/common/Button";
import { SectionTitle } from "@/components/user/SectionTitle";
import { USER_ROUTES } from "@/constants/routes";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { BusinessSlider, type BusinessItem } from "./BusinessSlider";

const BUSINESS_ITEMS: BusinessItem[] = [
  {
    title: "소재 솔루션",
    description: "고기능성 산업 소재를 개발·공급하여 고객사의 제품 경쟁력을 높입니다.",
    image: "/images/main/business-material.webp",
    href: USER_ROUTES.serviceField("material"),
  },
  {
    title: "에너지",
    description: "신재생 에너지 발전과 효율화 솔루션으로 탄소중립을 앞당깁니다.",
    image: "/images/main/business-energy.webp",
    href: USER_ROUTES.serviceField("energy"),
  },
  {
    title: "스마트 물류",
    description: "자동화 설비와 데이터 기반 운영으로 빠르고 정확한 물류를 구현합니다.",
    image: "/images/main/business-logistics.webp",
    href: USER_ROUTES.serviceField("logistics"),
  },
  {
    title: "엔지니어링",
    description: "설계부터 시공·운영까지 산업 플랜트 전 과정을 책임집니다.",
    image: "/images/main/business-engineering.webp",
    href: USER_ROUTES.serviceField("engineering"),
  },
];

export function BusinessSection() {
  return (
    <MotionScope
      aria-labelledby="business-title"
      className="flex flex-col gap-10 overflow-hidden bg-default py-section md:gap-12 lg:gap-16"
    >
      <Reveal
        preset="group"
        order={1}
        className="flex flex-col items-start gap-8 px-gutter md:flex-row md:items-end md:justify-between"
      >
        <RevealItem>
          <SectionTitle
            id="business-title"
            eyebrow="BUSINESS"
            title={"산업의 기반을 만드는\nLEESE의 사업 분야"}
            description="소재부터 에너지, 물류, 엔지니어링까지 산업 전반을 아우르는 통합 솔루션을 제공합니다."
          />
        </RevealItem>
        <RevealItem>
          <Button href={USER_ROUTES.services} variant="outline" size="medium" mobileSize="small">
            전체 사업 보기
          </Button>
        </RevealItem>
      </Reveal>

      <BusinessSlider items={BUSINESS_ITEMS} order={2} />
    </MotionScope>
  );
}
