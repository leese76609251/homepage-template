/**
 * 회사소개 > History — 연혁 (연도 목록 + 이벤트 패널)
 * 연도는 HISTORY_YEARS에 최신 연도가 먼저 오도록 내림차순으로 적습니다. 문구는 messages의 about.history.entries,
 * 이미지는 public/images/about/history-{연도}.webp입니다. 2015년 외 항목은 예시 문구입니다. 실제 연혁으로 교체합니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { HistorySlider, type HistoryEntry } from "./HistorySlider";

const HISTORY_YEARS = ["2026", "2023", "2020", "2015", "2008", "1998"] as const;

export async function HistorySection() {
  const { history: t } = (await getMessages()).about;
  const entries: HistoryEntry[] = HISTORY_YEARS.map((year) => ({
    year,
    ...t.entries[year],
    image: `/images/about/history-${year}.webp`,
  }));

  return (
    <MotionScope aria-labelledby="history-title" className="flex flex-col gap-10 px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal preset="group" order={1}>
        <RevealItem>
          <SectionTitle id="history-title" eyebrow="HISTORY" title={t.title} />
        </RevealItem>
      </Reveal>

      <Reveal preset="group" order={2} className="grid-layout items-center gap-y-10">
        <HistorySlider entries={entries} yearsLabel={t.yearsLabel} />
      </Reveal>
    </MotionScope>
  );
}
