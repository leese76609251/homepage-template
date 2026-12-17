/**
 * 뉴스 상세 본문 — Figma '뉴스 상세' > Article Section
 * (Head: 위치·카테고리·제목·날짜/조회 → Body: 대표 이미지·본문 → 첨부파일 → 이전글/다음글 → 목록으로)
 *
 *   <ArticleSection post={post} prev={prev} next={next} />
 *
 * - 제목이 페이지의 h1입니다(상단 비주얼 없음). 본문 소제목은 h2입니다.
 * - 본문은 Tiptap JSON을 서버에서 그립니다(lib/rich-text). 본문이 없으면 안내 문구를 보여 줍니다.
 * - 대표 이미지(썸네일)가 없거나 본문에 같은 이미지가 있으면(본문 이미지를 썸네일로 쓴 글) 이미지 영역을 그리지 않습니다.
 * - 애니메이션 없음(사용자 요청으로 Figma 주석의 Head group 효과를 제거했습니다).
 */
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { FileRow } from "@/components/user/FileRow";
import { formatNewsDate, getCategoryLabel, type NewsListItem, type NewsPost } from "@/constants/news";
import { USER_ROUTES } from "@/constants/routes";
import { RichText, richTextImages } from "@/lib/rich-text";
import { isMediaUrl } from "@/lib/upload";

export interface ArticleSectionProps {
  post: NewsPost;
  /** 이전글(더 오래된 글) */
  prev?: NewsListItem;
  /** 다음글(더 최신 글) */
  next?: NewsListItem;
}

const TITLE_ID = "news-article-title";

export function ArticleSection({ post, prev, next }: ArticleSectionProps) {
  const categoryLabel = getCategoryLabel(post.category);
  const cover = post.image && !richTextImages(post.body).includes(post.image) ? post.image : null;

  return (
    <article aria-labelledby={TITLE_ID} className="px-gutter pt-12 pb-section md:pt-20 lg:pt-30">
      <div className="mx-auto flex w-full max-w-article flex-col gap-12 md:gap-16">
        {/* Head */}
        <header className="flex flex-col items-start gap-3 border-b border-strong pb-8 md:gap-4 md:pb-12">
          <nav aria-label="현재 위치">
            <ol className="flex flex-wrap items-center gap-2 text-caption text-tertiary">
              <li>
                <Link href={USER_ROUTES.home} className="transition-colors hover:text-primary">
                  HOME
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden>/</span>
                <Link href={USER_ROUTES.news} className="transition-colors hover:text-primary">
                  뉴스
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden>/</span>
                <Link
                  href={`${USER_ROUTES.news}?category=${post.category}`}
                  className="transition-colors hover:text-primary"
                >
                  {categoryLabel}
                </Link>
              </li>
            </ol>
          </nav>
          <p className="text-label-s text-accent md:text-label-m">{categoryLabel}</p>
          <h1 id={TITLE_ID} className="text-heading-4 text-primary md:text-heading-3 lg:text-heading-2">
            {post.title}
          </h1>
          <p className="flex items-center gap-4 text-caption text-tertiary">
            <time dateTime={post.date}>{formatNewsDate(post.date)}</time>
            <span aria-hidden>|</span>
            <span>조회 {post.views.toLocaleString("ko-KR")}</span>
          </p>
        </header>

        {/* Body */}
        <div className="flex flex-col gap-6 md:gap-8">
          {cover && (
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
              <Image
                src={cover}
                alt=""
                fill
                unoptimized={isMediaUrl(cover)}
                sizes="(min-width: 1024px) 960px, 100vw"
                className="object-cover"
              />
            </div>
          )}
          {post.body ? (
            <RichText doc={post.body} />
          ) : (
            <p className="rounded-2xl bg-subtle px-6 py-10 text-center text-body-m text-tertiary md:py-12">
              이 게시물은 화면 구성을 확인하기 위한 예시 데이터입니다.
              <br />
              관리자 페이지에서 본문을 작성하면 이 자리에 표시됩니다.
            </p>
          )}
        </div>

        {/* Attachments */}
        {post.attachments.length > 0 && (
          <section aria-labelledby="news-attachments-title" className="flex flex-col gap-4">
            <h2 id="news-attachments-title" className="text-label-m text-primary">
              첨부파일
            </h2>
            <ul className="border-t border-strong">
              {post.attachments.map((file) => (
                <FileRow
                  key={file.href}
                  title={file.name}
                  format={file.format}
                  size={file.size}
                  href={file.href}
                  downloadName={file.name}
                  animated={false}
                />
              ))}
            </ul>
          </section>
        )}

        {/* Post Nav */}
        <nav aria-label="이전글 다음글">
          <ul className="border-t border-strong">
            <PostNavItem label="이전글" post={prev} />
            <PostNavItem label="다음글" post={next} />
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex justify-center">
          <Button href={USER_ROUTES.news} mobileSize="small" icon={null}>
            목록으로
          </Button>
        </div>
      </div>
    </article>
  );
}

/** Figma 'Post Nav Item' — 이전글/다음글 한 줄. 글이 없으면 안내 문구만 보여 줍니다. */
function PostNavItem({ label, post }: { label: string; post?: NewsListItem }) {
  const rowClass = "flex items-center gap-4 py-3 md:gap-8 md:py-5";
  const labelClass = "w-12 shrink-0 text-label-s text-primary md:w-20 md:text-label-m";

  return (
    <li className="border-b border-default">
      {post ? (
        <Link href={USER_ROUTES.newsDetail(post.id)} className={`group ${rowClass}`}>
          <span className={labelClass}>{label}</span>
          <span className="min-w-0 flex-1 truncate text-body-m text-secondary transition-colors duration-300 group-hover:text-primary">
            {post.title}
          </span>
          <time dateTime={post.date} className="hidden shrink-0 text-caption text-tertiary sm:block">
            {formatNewsDate(post.date)}
          </time>
        </Link>
      ) : (
        <div className={rowClass}>
          <span className={labelClass}>{label}</span>
          <span className="text-body-m text-tertiary">{label}이 없습니다.</span>
        </div>
      )}
    </li>
  );
}
