/**
 * 메인 회사 소개 + 성과 지표 — Figma 메인 > About
 * 지표 숫자는 SlotNumber(슬롯머신 효과)로 표시합니다. 문구와 지표는 messages의 home.about에서 수정합니다.
 */
import { Button } from "@/components/common/Button";
import { SectionTitle } from "@/components/user/SectionTitle";
import { StatItem } from "@/components/user/StatItem";
import { USER_ROUTES } from "@/constants/routes";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

export async function AboutSection() {
  const { about: t } = (await getMessages()).home;
  return (
    <MotionScope aria-labelledby="about-title" className="bg-subtle px-gutter py-section">
      <div className="grid-layout items-start gap-y-14">
        <Reveal preset="group" order={1} className="col-span-full flex flex-col items-start gap-10 lg:col-span-5 lg:gap-12">
          <RevealItem>
            <SectionTitle
              id="about-title"
              eyebrow="ABOUT US"
              title={t.title}
              description={t.description}
            />
          </RevealItem>
          <RevealItem>
            <Button href={USER_ROUTES.about} variant="outline" mobileSize="small">
              {t.link}
            </Button>
          </RevealItem>
        </Reveal>

        <Reveal
          as="ul"
          preset="group"
          order={2}
          className="col-span-full grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:col-span-6 lg:col-start-7 lg:gap-y-12"
        >
          {t.stats.map((stat) => (
            <StatItem key={stat.label} {...stat} slotOrder={2} />
          ))}
        </Reveal>
      </div>
    </MotionScope>
  );
}
