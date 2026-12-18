/**
 * 게시판 페이지네이션 — Figma 'Pagination' (이전 / 번호 최대 5개 / 다음)
 *
 *   <Pagination page={2} totalPages={8} getHref={(p) => `/news?page=${p}`} />
 *
 * - 링크 이동 방식이라 서버 컴포넌트에서 씁니다(getHref는 함수라 클라이언트 컴포넌트로 넘길 수 없습니다).
 * - 번호는 현재 페이지를 가운데에 두고 최대 5개를 보여 줍니다. 첫·마지막 페이지에서는 이전·다음이 비활성입니다.
 * - 페이지가 1개뿐이면 아무것도 그리지 않습니다.
 * - scroll={false}: 페이지 맨 위로 튀지 않습니다. 목록 시작으로 올리는 일은 BoardScrollAnchor가 맡습니다.
 * - labels: 스크린 리더 문구. 생략하면 한국어입니다(관리자). 사용자 화면은 messages의 news.pagination을 넘깁니다.
 */
import { Icon } from "@/components/common/Icon";
import { LocaleLink } from "@/components/common/LocaleLink";
import { cn } from "@/lib/cn";

const VISIBLE_PAGES = 5;

export interface PaginationLabels {
  label: string;
  prev: string;
  next: string;
  /** 번호 앞에 읽는 말 ("페이지 3") */
  page: string;
}

const KO_LABELS: PaginationLabels = { label: "페이지", prev: "이전 페이지", next: "다음 페이지", page: "페이지 " };

export interface PaginationProps {
  page: number;
  totalPages: number;
  getHref: (page: number) => string;
  labels?: PaginationLabels;
  className?: string;
}

const itemClass = "flex size-10 items-center justify-center rounded-full text-label-m transition-colors duration-300";
const arrowClass = cn(itemClass, "border border-default");

export function Pagination({ page, totalPages, getHref, labels = KO_LABELS, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  const start = Math.max(1, Math.min(page - Math.floor(VISIBLE_PAGES / 2), totalPages - VISIBLE_PAGES + 1));
  const pages = Array.from({ length: Math.min(VISIBLE_PAGES, totalPages) }, (_, i) => start + i);

  const arrow = (target: number, icon: "chevron_left" | "chevron_right", label: string) =>
    target < 1 || target > totalPages ? (
      <span aria-disabled="true" className={cn(arrowClass, "text-tertiary opacity-40")}>
        <Icon name={icon} className="size-5" />
        <span className="sr-only">{label}</span>
      </span>
    ) : (
      <LocaleLink href={getHref(target)} scroll={false} className={cn(arrowClass, "text-primary hover:bg-muted")}>
        <Icon name={icon} className="size-5" />
        <span className="sr-only">{label}</span>
      </LocaleLink>
    );

  return (
    <nav aria-label={labels.label} className={cn("flex items-center gap-2", className)}>
      {arrow(page - 1, "chevron_left", labels.prev)}
      <ol className="flex items-center gap-1 sm:gap-2">
        {pages.map((p) => (
          <li key={p}>
            <LocaleLink
              href={getHref(p)}
              scroll={false}
              aria-current={p === page ? "page" : undefined}
              className={cn(itemClass, p === page ? "bg-inverse text-inverse" : "text-secondary hover:bg-muted")}
            >
              <span className="sr-only">{labels.page}</span>
              {p}
            </LocaleLink>
          </li>
        ))}
      </ol>
      {arrow(page + 1, "chevron_right", labels.next)}
    </nav>
  );
}
