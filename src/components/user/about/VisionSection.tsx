/**
 * 회사소개 > Vision — 비전 문구 + 핵심가치 카드 3개 (어두운 배경, Figma 'ESG Pillar' 재사용)
 * 문구는 messages의 about.vision에서 수정합니다.
 */
import { PillarCard } from "@/components/user/PillarCard";
import { SectionTitle } from "@/components/user/SectionTitle";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal } from "@/lib/motion";

export async function VisionSection() {
  const { vision: t } = (await getMessages()).about;
  return (
    <MotionScope aria-labelledby="vision-title" className="flex flex-col gap-10 bg-inverse px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal preset="group" order={1}>
        <SectionTitle
          staggered
          id="vision-title"
          theme="dark"
          eyebrow="VISION"
          title={t.title}
          description={t.description}
        />
      </Reveal>

      <Reveal as="ul" preset="group" order={2} className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {t.values.map((value, index) => (
          <PillarCard
            key={value.title}
            mark={String(index + 1).padStart(2, "0")}
            title={value.title}
            description={value.description}
          />
        ))}
      </Reveal>
    </MotionScope>
  );
}
