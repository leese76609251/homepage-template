/**
 * ESG > Strategy — Figma 'ESG' > Strategy (E · S · G 3행, 이미지·텍스트 좌우 교차)
 *
 * 애니메이션 (Figma 주석, 행마다 trigger: scope)
 * - Image: effect fade-in, order 1
 * - Text: preset group, order 2 (Head → 설명 → 특징 목록 순차)
 *
 * - 순서·이미지는 STRATEGIES, 문구는 messages의 esg.strategy에서 수정합니다.
 * - 너비는 레이아웃 그리드 칸 수로 정합니다(이미지 6칸 + 빈 1칸 + 텍스트 5칸).
 * - 모바일·태블릿은 이미지 → 텍스트 순으로 쌓고, 데스크톱에서 홀수 행만 좌우를 뒤집습니다.
 * - 데스크톱에서 행 높이는 텍스트가 정하고, 이미지는 9:7 비율을 기본으로 하되 텍스트 높이를 넘지 않습니다(세로 가운데 정렬).
 */
import Image from "next/image";
import { Icon } from "@/components/common/Icon";
import { cn } from "@/lib/cn";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const STRATEGIES = [
  { key: "E", image: "/images/esg/environment.webp" },
  { key: "S", image: "/images/esg/social.webp" },
  { key: "G", image: "/images/esg/governance.webp" },
] as const;

export async function StrategySection() {
  const { strategy: t } = (await getMessages()).esg;
  return (
    <section
      aria-label={t.label}
      className="flex flex-col gap-section px-gutter pt-10 pb-section md:pt-12 lg:pt-16"
    >
      {STRATEGIES.map((item, index) => {
        const reversed = index % 2 === 1;
        const text = t.items[item.key];
        const titleId = `esg-strategy-${item.key.toLowerCase()}`;

        return (
          <MotionScope
            key={item.key}
            as="article"
            aria-labelledby={titleId}
            className="grid-layout items-center gap-y-8 md:gap-y-10"
          >
            <Reveal
              effect="fade-in"
              order={1}
              className={cn(
                "col-span-full lg:relative lg:col-span-6 lg:self-stretch",
                reversed && "lg:col-start-7",
              )}
            >
              {/* 데스크톱: absolute로 행 높이 계산에서 빠지고, 9:7 높이가 텍스트 높이(행 높이)를 넘으면 max-h-full로 잘립니다. */}
              <div className="relative aspect-9/7 w-full overflow-hidden rounded-2xl bg-muted lg:absolute lg:inset-x-0 lg:top-1/2 lg:max-h-full lg:-translate-y-1/2">
                <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </Reveal>

            <Reveal
              preset="group"
              order={2}
              className={cn(
                "col-span-full flex flex-col gap-6 md:gap-8 lg:col-span-5",
                reversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8",
              )}
            >
              <RevealItem className="flex flex-col gap-3 lg:gap-4">
                <p className="text-eyebrow text-accent">{item.key}</p>
                <h3 id={titleId} className="text-heading-4 text-primary md:text-heading-3 lg:text-heading-2">
                  {text.title}
                </h3>
              </RevealItem>
              <RevealItem as="p" className="text-body-l text-secondary">
                {text.description}
              </RevealItem>
              <RevealItem as="ul">
                {text.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 border-b border-default py-3 md:py-4">
                    <Icon name="check" className="size-5 shrink-0 text-accent" />
                    <span className="text-body-m text-primary">{feature}</span>
                  </li>
                ))}
              </RevealItem>
            </Reveal>
          </MotionScope>
        );
      })}
    </section>
  );
}
