/**
 * 메인 ESG — Figma 메인 > ESG (3대 축 카드 + 하단 marquee 문구)
 * 문구는 messages의 home.esg에서 수정합니다. marquee 문구는 언어와 상관없이 같습니다.
 */
import { Button } from "@/components/common/Button";
import { PillarCard } from "@/components/user/PillarCard";
import { SectionTitle } from "@/components/user/SectionTitle";
import { USER_ROUTES } from "@/constants/routes";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const PILLARS = ["E", "S", "G"] as const;

const MARQUEE_TEXT = "SUSTAINABLE GROWTH  ·  TRUSTED PARTNER  ·  BETTER TOMORROW  ·";

export async function EsgSection() {
  const { esg: t } = (await getMessages()).home;
  return (
    <MotionScope aria-labelledby="esg-title" className="overflow-hidden bg-inverse py-section">
      <div className="flex flex-col gap-10 px-gutter md:gap-12 lg:gap-16">
        <Reveal
          preset="group"
          order={1}
          className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between"
        >
          <RevealItem>
            <SectionTitle
              id="esg-title"
              theme="dark"
              eyebrow="ESG"
              title={t.title}
              description={t.description}
            />
          </RevealItem>
          <RevealItem>
            <Button href={USER_ROUTES.esg} variant="outline-inverse" size="medium" mobileSize="small">
              {t.link}
            </Button>
          </RevealItem>
        </Reveal>

        <Reveal as="ul" preset="group" order={2} className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {PILLARS.map((letter) => (
            <PillarCard key={letter} mark={letter} {...t.pillars[letter]} />
          ))}
        </Reveal>
      </div>

      {/* marquee: 같은 문구를 두 번 넣어 -50% 이동으로 끊김 없이 반복합니다. 간격은 gap 대신 padding으로 둡니다. */}
      <div aria-hidden className="mt-16 overflow-hidden lg:mt-24">
        <div className="marquee-track animate-marquee text-heading-1 whitespace-pre text-white/12 [--marquee-duration:40s] lg:text-display-1">
          <span className="pr-16">{MARQUEE_TEXT}</span>
          <span className="pr-16">{MARQUEE_TEXT}</span>
        </div>
      </div>
    </MotionScope>
  );
}
