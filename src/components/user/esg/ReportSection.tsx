/**
 * ESG > Report — Figma 'ESG' > Report (지속가능경영보고서 다운로드 목록, 'File Row' 세로 나열)
 *
 * 애니메이션 (Figma 주석, 섹션 트리거)
 * - Section Title: preset single, order 1
 * - Files: preset group, order 2 (행마다 순차)
 *
 * - 보고서 파일은 public/files/esg/ 에 넣으면 됩니다(아래 REPORTS의 href와 파일 이름을 맞춥니다).
 * - 지금은 모든 언어가 같은 파일을 내려받습니다.
 */
import { FileRow } from "@/components/user/FileRow";
import { SectionTitle } from "@/components/user/SectionTitle";
import { getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal } from "@/lib/motion";

interface ReportFile {
  year: string;
  /** 파일 형식 (예: PDF) */
  format: string;
  /** 파일 용량 표기 (예: 12.4MB). 파일을 교체하면 실제 크기로 함께 바꿉니다. */
  size: string;
  href: string;
}

const REPORTS: ReportFile[] = [
  { year: "2026", format: "PDF", size: "34.6KB", href: "/files/esg/leese-sustainability-report-2026.pdf" },
  { year: "2025", format: "PDF", size: "34.5KB", href: "/files/esg/leese-sustainability-report-2025.pdf" },
  { year: "2024", format: "PDF", size: "34.5KB", href: "/files/esg/leese-sustainability-report-2024.pdf" },
];

export async function ReportSection() {
  const { report: t } = (await getMessages()).esg;
  return (
    <MotionScope aria-labelledby="esg-report-title" className="flex flex-col gap-10 px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal order={1}>
        <SectionTitle
          id="esg-report-title"
          eyebrow="REPORT"
          title={t.title}
          description={t.description}
        />
      </Reveal>
      <Reveal as="ul" preset="group" order={2} className="border-t border-strong">
        {REPORTS.map(({ year, ...file }) => (
          <FileRow key={file.href} title={t.fileTitle.replace("{year}", year)} {...file} />
        ))}
      </Reveal>
    </MotionScope>
  );
}
