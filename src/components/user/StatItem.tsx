/**
 * 성과 지표 한 칸 — Figma 'Stat Item' (Value + Unit(포인트 컬러) + Label, 상단 굵은 선)
 * Reveal preset="group" as="ul" 안에서 <li>로 렌더링됩니다.
 *
 *   <Reveal as="ul" preset="group" order={2}>
 *     {STATS.map((s) => <StatItem key={s.label} {...s} />)}
 *   </Reveal>
 *
 * - slotOrder: Figma 주석에 '슬롯머신 효과'가 있을 때만 지정합니다(숫자가 SlotNumber로 바뀜, 값은 섹션 order와 같게).
 */
import { RevealItem, SlotNumber } from "@/lib/motion";

export interface Stat {
  value: string;
  unit?: string;
  label: string;
}

export interface StatItemProps extends Stat {
  slotOrder?: number;
}

const VALUE_CLASS = "text-heading-3 text-primary md:text-heading-2 lg:text-heading-1";

export function StatItem({ value, unit, label, slotOrder }: StatItemProps) {
  return (
    <RevealItem as="li" className="flex flex-col gap-2 border-t border-strong pt-6 lg:pt-8">
      <p className="flex items-baseline gap-1 md:gap-2">
        {slotOrder === undefined ? (
          <span className={VALUE_CLASS}>{value}</span>
        ) : (
          <SlotNumber value={value} order={slotOrder} className={VALUE_CLASS} />
        )}
        {unit && <span className="text-title-1 text-accent md:text-heading-3 lg:text-heading-2">{unit}</span>}
      </p>
      <p className="text-body-s text-secondary md:text-body-m">{label}</p>
    </RevealItem>
  );
}
