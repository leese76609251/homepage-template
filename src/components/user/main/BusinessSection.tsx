/**
 * 메인 사업 분야 — Figma 메인 > Business
 * 카드 순서·이미지는 BUSINESS_ITEMS, 문구는 messages의 home.business에서 수정합니다. 카드는 서비스소개의 해당 분야 탭(id)으로 연결합니다.
 * 순서대로 슬라이드되며 첫 항목이 처음 가운데에 옵니다.
 */
import { Button } from "@/components/common/Button";
import { SectionTitle } from "@/components/user/SectionTitle";
import { USER_ROUTES } from "@/constants/routes";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { BusinessSlider, type BusinessItem } from "./BusinessSlider";

const BUSINESS_ITEMS = [
  { id: "material", image: "/images/main/business-material.webp" },
  { id: "energy", image: "/images/main/business-energy.webp" },
  { id: "logistics", image: "/images/main/business-logistics.webp" },
  { id: "engineering", image: "/images/main/business-engineering.webp" },
] as const;

export async function BusinessSection() {
  const { business: t } = (await getMessages()).home;
  const items: BusinessItem[] = BUSINESS_ITEMS.map(({ id, image }) => ({
    ...t.items[id],
    image,
    href: USER_ROUTES.serviceField(id),
  }));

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
            title={t.title}
            description={t.description}
          />
        </RevealItem>
        <RevealItem>
          <Button href={USER_ROUTES.services} variant="outline" size="medium" mobileSize="small">
            {t.viewAll}
          </Button>
        </RevealItem>
      </Reveal>

      <BusinessSlider
        items={items}
        text={{ label: t.sliderLabel, more: t.more, moreLabel: t.moreLabel, selectLabel: t.selectLabel }}
        order={2}
      />
    </MotionScope>
  );
}
