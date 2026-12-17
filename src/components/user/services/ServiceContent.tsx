/**
 * 서비스소개 > Services — 선택한 분야의 콘텐츠 (Figma '서비스소개 - 분야 탭' > Services)
 * Overview · Stats · Strengths · Capabilities 4개 블록이며, 블록마다 따로 애니메이션이 트리거됩니다.
 *
 * 애니메이션 (Figma 주석)
 * - Overview(trigger: self): Top group order 1 → Image single order 2
 * - Stats·Strengths·Capabilities(trigger: scope): 제목 group order 1 → 목록·이미지 order 2
 * - Stats 숫자는 슬롯머신 효과(slotOrder 2)
 */
import Image from "next/image";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { SectionTitle } from "@/components/user/SectionTitle";
import { StatItem } from "@/components/user/StatItem";
import type { ServiceField } from "@/constants/services";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { CapabilityCard } from "./CapabilityCard";
import { StrengthsBlock } from "./StrengthsBlock";

export function ServiceContent({ field }: { field: ServiceField }) {
  const { id, overview, stats, strengths, capabilities } = field;
  return (
    <div className="flex flex-col gap-section px-gutter pt-10 pb-section md:pt-12 lg:pt-16">
      {/* Overview */}
      <MotionScope aria-labelledby={`${id}-title`} className="flex flex-col gap-10 md:gap-12 lg:gap-16">
        <Reveal preset="group" order={1} className="mx-auto flex max-w-[760px] flex-col items-center gap-6 text-center">
          <RevealItem className="flex flex-col items-center gap-3 lg:gap-4">
            <p className="text-eyebrow text-accent">{overview.eyebrow}</p>
            <h2
              id={`${id}-title`}
              className="text-heading-4 whitespace-pre-line text-primary md:text-heading-3 lg:text-heading-2"
            >
              {overview.title}
            </h2>
          </RevealItem>
          <RevealItem as="p" className="text-body-s text-secondary md:text-body-m">
            {overview.description}
          </RevealItem>
        </Reveal>
        <Reveal order={2}>
          {overview.image ? (
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl md:aspect-9/4">
              <Image src={overview.image} alt="" fill sizes="100vw" className="object-cover" />
            </div>
          ) : (
            <ImagePlaceholder label={overview.imageLabel} className="aspect-4/3 rounded-2xl md:aspect-9/4" />
          )}
        </Reveal>
      </MotionScope>

      {/* Stats */}
      <MotionScope aria-labelledby={`${id}-stats-title`} className="flex flex-col gap-10 md:gap-12 lg:gap-16">
        <Reveal preset="group" order={1}>
          <SectionTitle staggered as="h3" id={`${id}-stats-title`} eyebrow="KEY FIGURES" title={stats.title} />
        </Reveal>
        <Reveal as="ul" preset="group" order={2} className="grid gap-y-10 md:grid-cols-3 md:gap-x-6">
          {stats.items.map((stat) => (
            <StatItem key={stat.label} {...stat} slotOrder={2} />
          ))}
        </Reveal>
      </MotionScope>

      {/* Strengths: 아코디언 ↔ 이미지 연동이라 클라이언트 컴포넌트 */}
      <StrengthsBlock id={`${id}-strengths-title`} title={strengths.title} items={strengths.items} />

      {/* Capabilities */}
      <MotionScope aria-labelledby={`${id}-capabilities-title`} className="flex flex-col gap-10 md:gap-12 lg:gap-16">
        <Reveal preset="group" order={1}>
          <SectionTitle
            staggered
            as="h3"
            id={`${id}-capabilities-title`}
            eyebrow="CAPABILITY"
            title={capabilities.title}
          />
        </Reveal>
        <Reveal as="ul" preset="group" order={2} className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {capabilities.items.map((item) => (
            <CapabilityCard key={item.title} {...item} />
          ))}
        </Reveal>
      </MotionScope>
    </div>
  );
}
