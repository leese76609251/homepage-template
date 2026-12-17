/**
 * 서비스소개 > Process — Figma '서비스소개 - 분야 탭' > Process ('Process Step' 5개)
 * 분야와 관계없이 공통입니다. 단계는 STEPS만 수정하며, 번호(STEP 01…)는 순서대로 자동으로 붙습니다.
 *
 * 애니메이션 (Figma 주석): 제목 single order 1 → 단계 목록 group order 2
 * 단계 목록은 모바일 1열 → sm 2열 → lg 5열입니다.
 */
import { SectionTitle } from "@/components/user/SectionTitle";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";

const STEPS = [
  { title: "상담 접수", description: "온라인 문의 또는 전화로 요구사항을 접수합니다." },
  { title: "현장 진단", description: "전문 엔지니어가 현장을 방문해 현황을 분석합니다." },
  { title: "솔루션 제안", description: "기술과 비용을 고려한 맞춤 방안을 제안합니다." },
  { title: "계약 · 수행", description: "체계적인 일정 관리로 프로젝트를 수행합니다." },
  { title: "사후 관리", description: "운영 모니터링과 정기 점검으로 성과를 유지합니다." },
] as const;

export function ProcessSection() {
  return (
    <MotionScope
      aria-labelledby="process-title"
      className="flex flex-col gap-10 bg-subtle px-gutter py-section md:gap-12 lg:gap-16"
    >
      <Reveal order={1}>
        <SectionTitle
          id="process-title"
          eyebrow="PROCESS"
          title="프로젝트 진행 프로세스"
          description="첫 상담부터 사후 관리까지, 전담 매니저가 모든 과정을 함께합니다."
        />
      </Reveal>

      <Reveal as="ol" preset="group" order={2} className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((step, index) => (
          <RevealItem
            as="li"
            key={step.title}
            className="flex flex-col items-start gap-3 border-t border-inverse pt-6 md:border-t-2 md:border-strong lg:gap-4 lg:pt-8"
          >
            <span className="text-eyebrow text-accent">STEP {String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-title-2 text-primary md:text-title-1">{step.title}</h3>
            <p className="text-body-s text-secondary">{step.description}</p>
          </RevealItem>
        ))}
      </Reveal>
    </MotionScope>
  );
}
