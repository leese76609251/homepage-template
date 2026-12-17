/**
 * 어두운 배경용 카드 — Figma 'ESG Pillar' (큰 문자·번호 + 제목 + 설명, 선택 링크)
 * Reveal preset="group" as="ul" 안에서 <li>로 렌더링됩니다. (메인 ESG, 회사소개 Vision 등)
 *
 *   <PillarCard mark="01" title="신뢰 · Trust" description="…" />
 *   <PillarCard mark="E" title="Environment · 환경" description="…" href="/esg" />
 */
import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { RevealItem } from "@/lib/motion";

export interface PillarCardProps {
  /** 카드 상단의 큰 문자·번호 (장식용, 보조기술에서 숨김) */
  mark: string;
  title: string;
  description: string;
  /** 지정하면 하단에 '자세히 보기' 링크를 표시합니다. */
  href?: string;
  linkLabel?: string;
}

export function PillarCard({ mark, title, description, href, linkLabel = "자세히 보기" }: PillarCardProps) {
  return (
    <RevealItem as="li" className="flex flex-col items-start gap-6 rounded-2xl bg-inverse-subtle p-6 lg:gap-8 lg:p-8">
      <span aria-hidden className="text-heading-1 text-inverse lg:text-display-1">
        {mark}
      </span>
      <div className="flex flex-col gap-3 lg:gap-4">
        <h3 className="text-title-1 text-inverse">{title}</h3>
        <p className="text-body-s text-inverse-secondary">{description}</p>
      </div>
      {href && (
        <Link href={href} className="group mt-auto inline-flex items-center gap-2 text-label-m text-inverse">
          {linkLabel}
          <span className="sr-only"> - {title}</span>
          <Icon name="arrow_forward" className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </RevealItem>
  );
}
