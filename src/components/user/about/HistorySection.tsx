/**
 * 회사소개 > History — 연혁 (연도 목록 + 이벤트 패널)
 * HISTORY만 수정하면 됩니다. 최신 연도가 먼저 오도록 내림차순으로 적습니다.
 * 2015년 외 항목은 예시 문구입니다. 실제 연혁으로 교체합니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { HistorySlider, type HistoryEntry } from "./HistorySlider";

const HISTORY: readonly HistoryEntry[] = [
  {
    year: "2026",
    title: "글로벌 거점 38개국 확대와\n임직원 1,250명 돌파",
    description: "북미·유럽 거점을 새로 열어 해외 고객 대응 체계를 갖추고, 함께하는 구성원이 1,250명을 넘어섰습니다.",
    image: "/images/about/history-2026.webp",
  },
  {
    year: "2023",
    title: "스마트 물류 통합 플랫폼 출시",
    description: "입고부터 배송까지 실시간으로 관리하는 통합 물류 플랫폼을 선보이며 스마트 물류 사업을 본격화했습니다.",
    image: "/images/about/history-2023.webp",
  },
  {
    year: "2020",
    title: "엔지니어링 사업 부문 신설",
    description: "설계·시공·유지관리를 아우르는 엔지니어링 부문을 신설해 프로젝트 전 과정을 책임지는 체계를 갖췄습니다.",
    image: "/images/about/history-2020.webp",
  },
  {
    year: "2015",
    title: "신재생 에너지 사업 진출과\n유가증권시장 상장",
    description: "태양광 발전 EPC 사업을 시작하며 에너지 분야로 사업을 확장했고, 같은 해 유가증권시장(KOSPI)에 상장했습니다.",
    image: "/images/about/history-2015.webp",
  },
  {
    year: "2008",
    title: "소재 기술연구소 설립",
    description: "고기능성 산업 소재를 직접 개발하는 기술연구소를 세워 유통을 넘어 솔루션 기업으로 도약했습니다.",
    image: "/images/about/history-2008.webp",
  },
  {
    year: "1998",
    title: "LEESE 설립",
    description: "산업 소재 유통 회사로 출발해 고객 곁에서 문제를 함께 해결하는 파트너의 첫걸음을 내디뎠습니다.",
    image: "/images/about/history-1998.webp",
  },
];

export function HistorySection() {
  return (
    <MotionScope aria-labelledby="history-title" className="flex flex-col gap-10 px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal preset="group" order={1}>
        <RevealItem>
          <SectionTitle id="history-title" eyebrow="HISTORY" title="LEESE가 걸어온 길" />
        </RevealItem>
      </Reveal>

      <Reveal preset="group" order={2} className="grid-layout items-center gap-y-10">
        <HistorySlider entries={HISTORY} />
      </Reveal>
    </MotionScope>
  );
}
