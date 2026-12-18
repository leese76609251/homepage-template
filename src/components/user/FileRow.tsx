/**
 * 파일 다운로드 행 — Figma 'File Row' (파일 이름 + 형식·용량 + 다운로드 버튼)
 * ESG 보고서 · 뉴스 상세 첨부파일에서 씁니다. 상단 굵은 선이 있는 <ul> 안에 세로로 나열합니다.
 *
 *   <Reveal as="ul" preset="group" order={2} className="border-t border-strong">
 *     <FileRow title="2026 지속가능경영보고서" format="PDF" size="12.4MB" href="/files/esg/report-2026.pdf" />
 *   </Reveal>
 *
 * - animated={false}: 애니메이션 없이 일반 <li>로 렌더링합니다(Reveal group 밖에서 쓸 때).
 * - downloadName: 내려받을 때 저장될 파일 이름(생략하면 href의 파일 이름).
 * - '다운로드' 버튼이 여러 개라 스크린 리더용으로 파일 이름·형식·용량을 덧붙입니다.
 */
import { Button } from "@/components/common/Button";
import { getMessages } from "@/lib/i18n/server";
import { RevealItem } from "@/lib/motion";

export interface FileRowProps {
  title: string;
  format: string;
  size: string;
  href: string;
  downloadName?: string;
  /** false면 Reveal group 밖에서 애니메이션 없이 씁니다. (기본 true) */
  animated?: boolean;
}

const rowClass = "flex items-center justify-between gap-4 border-b border-default py-4";

export async function FileRow({ title, format, size, href, downloadName, animated = true }: FileRowProps) {
  const { common } = await getMessages();
  const content = (
    <>
      <div className="flex min-w-0 flex-col gap-1 md:gap-2">
        <p className="text-label-l text-primary wrap-anywhere md:text-title-2">{title}</p>
        <p className="text-caption text-tertiary">
          {format} · {size}
        </p>
      </div>
      <Button href={href} download={downloadName ?? true} variant="outline" size="medium" mobileSize="small" icon="file_download">
        {common.download}
        <span className="sr-only">
          {" "}
          {title} ({format}, {size})
        </span>
      </Button>
    </>
  );
  return animated ? (
    <RevealItem as="li" className={rowClass}>
      {content}
    </RevealItem>
  ) : (
    <li className={rowClass}>{content}</li>
  );
}
