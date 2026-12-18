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
import { Button } from "@/components/common/Button";
import { LocaleLink } from "@/components/common/LocaleLink";
import { FileRow } from "@/components/user/FileRow";
import { formatNewsDate, getCategoryLabel, type NewsListItem, type NewsPost } from "@/constants/news";
import { USER_ROUTES } from "@/constants/routes";
import { getMessages } from "@/lib/i18n/server";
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

export async function ArticleSection({ post, prev, next }: ArticleSectionProps) {
  const messages = await getMessages();
  const t = messages.news.article;
  const { locale } = post;
  const categoryLabel = getCategoryLabel(post.category, locale);
  const cover = post.image && !richTextImages(post.body).includes(post.image) ? post.image : null;

  return (
    <article aria-labelledby={TITLE_ID} className="px-gutter pt-12 pb-section md:pt-20 lg:pt-30">
      <div className="mx-auto flex w-full max-w-article flex-col gap-12 md:gap-16">
        {/* Head */}
        <header className="flex flex-col items-start gap-3 border-b border-strong pb-8 md:gap-4 md:pb-12">
          <nav aria-label={messages.common.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-2 text-caption text-tertiary">
              <li>
                <LocaleLink href={USER_ROUTES.home} className="transition-colors hover:text-primary">
                  HOME
                </LocaleLink>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden>/</span>
                <LocaleLink href={USER_ROUTES.news} className="transition-colors hover:text-primary">
                  {messages.nav.news}
                </LocaleLink>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden>/</span>
                <LocaleLink
                  href={`${USER_ROUTES.news}?category=${post.category}`}
                  className="transition-colors hover:text-primary"
                >
                  {categoryLabel}
                </LocaleLink>
              </li>
            </ol>
          </nav>
          <p className="text-label-s text-accent md:text-label-m">{categoryLabel}</p>
          <h1 id={TITLE_ID} className="text-heading-4 text-primary md:text-heading-3 lg:text-heading-2">
            {post.title}
          </h1>
          <p className="flex items-center gap-4 text-caption text-tertiary">
            <time dateTime={post.date}>{formatNewsDate(post.date, locale)}</time>
            <span aria-hidden>|</span>
            <span>{t.views.replace("{n}", post.views.toLocaleString(locale))}</span>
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
            <p className="rounded-2xl bg-subtle px-6 py-10 text-center text-body-m whitespace-pre-line text-tertiary md:py-12">
              {t.placeholder}
            </p>
          )}
        </div>

        {/* Attachments */}
        {post.attachments.length > 0 && (
          <section aria-labelledby="news-attachments-title" className="flex flex-col gap-4">
            <h2 id="news-attachments-title" className="text-label-m text-primary">
              {t.attachments}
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
        <nav aria-label={t.postNav}>
          <ul className="border-t border-strong">
            <PostNavItem label={t.prev} emptyText={t.noPrev} post={prev} locale={locale} />
            <PostNavItem label={t.next} emptyText={t.noNext} post={next} locale={locale} />
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex justify-center">
          <Button href={USER_ROUTES.news} mobileSize="small" icon={null}>
            {t.backToList}
          </Button>
        </div>
      </div>
    </article>
  );
}

/** Figma 'Post Nav Item' — 이전글/다음글 한 줄. 글이 없으면 안내 문구만 보여 줍니다. 이전·다음 글은 항상 같은 언어입니다. */
function PostNavItem({
  label,
  emptyText,
  post,
  locale,
}: {
  label: string;
  emptyText: string;
  post?: NewsListItem;
  locale: NewsPost["locale"];
}) {
  const rowClass = "flex items-center gap-4 py-3 md:gap-8 md:py-5";
  const labelClass = "w-12 shrink-0 text-label-s text-primary md:w-20 md:text-label-m";

  return (
    <li className="border-b border-default">
      {post ? (
        <LocaleLink href={USER_ROUTES.newsDetail(post.id)} className={`group ${rowClass}`}>
          <span className={labelClass}>{label}</span>
          <span className="min-w-0 flex-1 truncate text-body-m text-secondary transition-colors duration-300 group-hover:text-primary">
            {post.title}
          </span>
          <time dateTime={post.date} className="hidden shrink-0 text-caption text-tertiary sm:block">
            {formatNewsDate(post.date, locale)}
          </time>
        </LocaleLink>
      ) : (
        <div className={rowClass}>
          <span className={labelClass}>{label}</span>
          <span className="text-body-m text-tertiary">{emptyText}</span>
        </div>
      )}
    </li>
  );
}
