/**
 * 어두운 배경용 카드 — Figma 'ESG Pillar' (큰 문자·번호 + 제목 + 설명)
 * Reveal preset="group" as="ul" 안에서 <li>로 렌더링됩니다. (메인 ESG, 회사소개 Vision 등)
 *
 *   <PillarCard mark="01" title="신뢰 · Trust" description="…" />
 */
import { RevealItem } from "@/lib/motion";

export interface PillarCardProps {
  /** 카드 상단의 큰 문자·번호 (장식용, 보조기술에서 숨김) */
  mark: string;
  title: string;
  description: string;
}

export function PillarCard({ mark, title, description }: PillarCardProps) {
  return (
    <RevealItem as="li" className="flex flex-col items-start gap-6 rounded-2xl bg-inverse-subtle p-6 lg:gap-8 lg:p-8">
      <span aria-hidden className="text-heading-1 text-inverse lg:text-display-1">
        {mark}
      </span>
      <div className="flex flex-col gap-3 lg:gap-4">
        <h3 className="text-title-1 text-inverse">{title}</h3>
        <p className="text-body-s text-inverse-secondary">{description}</p>
      </div>
    </RevealItem>
  );
}
