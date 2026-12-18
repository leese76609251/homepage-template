/**
 * 뉴스 목록 — Figma '뉴스' > Category Tab · Board (건수 + 검색 + 카드 그리드 + 페이지네이션)
 *
 *   <NewsBoard category="press" query="ESG" page={2} />
 *
 * - 조건은 모두 주소에 담깁니다: /news?category=press&q=ESG&page=2 (새로고침·공유·뒤로 가기 유지)
 * - 탭을 바꾸거나 검색하면 1페이지로 돌아갑니다. 탭을 바꿔도 검색어는 유지됩니다.
 * - 목록 아래쪽에서 페이지를 넘기면 BoardScrollAnchor가 카테고리 탭 위치로 올려 줍니다.
 * - 카드 그리드는 조건이 바뀔 때마다 다시 그려 등장 애니메이션을 재생합니다(key).
 */
import Form from "next/form";
import { Icon } from "@/components/common/Icon";
import { LocaleLink } from "@/components/common/LocaleLink";
import { BoardScrollAnchor } from "@/components/user/BoardScrollAnchor";
import { NewsCard } from "@/components/user/NewsCard";
import { Pagination } from "@/components/user/Pagination";
import { localePath } from "@/constants/locales";
import { NEWS_CATEGORIES, type NewsCategoryId } from "@/constants/news";
import { USER_ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal } from "@/lib/motion";
import { getNewsList } from "@/lib/news";

/** 한 페이지에 보여 줄 게시물 수 (3열 × 3줄) */
export const NEWS_PAGE_SIZE = 9;

const BOARD_ID = "news-board";

export interface NewsBoardProps {
  category?: NewsCategoryId;
  query: string;
  /** 1부터. 범위를 벗어나면 가장 가까운 페이지로 맞춥니다. */
  page: number;
}

/** 목록 주소 만들기. 기본값(전체·검색어 없음·1페이지)은 주소에서 뺍니다. */
function newsListHref({ category, query, page }: { category?: NewsCategoryId; query?: string; page?: number }) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (query) params.set("q", query);
  if (page && page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `${USER_ROUTES.news}?${search}` : USER_ROUTES.news;
}

export async function NewsBoard({ category, query, page: requestedPage }: NewsBoardProps) {
  const locale = await getLocale();
  const { news } = await getMessages();
  const t = news.board;
  const searchAction = localePath(locale, USER_ROUTES.news);
  const {
    items: pagePosts,
    total,
    page,
    totalPages,
  } = await getNewsList({ locale, category, query, page: requestedPage, pageSize: NEWS_PAGE_SIZE });
  const tabs = [
    { id: undefined, label: t.all },
    ...NEWS_CATEGORIES.map((c) => ({ id: c.id, label: c.label[locale] })),
  ];
  const listKey = `${category ?? "all"}|${query}|${page}`;
  // "전체 {n}건" → 숫자 앞뒤 글자
  const [countBefore, countAfter] = (query ? t.searchTotal : t.total).split("{n}");

  return (
    <>
      <BoardScrollAnchor targetId={BOARD_ID} watch={listKey} />

      {/* Category Tab: 서비스소개 Sub Tab과 같은 모양. 페이지 이동 링크라 tablist 대신 nav + aria-current를 씁니다.
          모바일은 4칸을 똑같이 나눠 한 줄에 넣고(flex-1), md부터 Figma처럼 가운데 정렬합니다. */}
      <nav id={BOARD_ID} aria-label={t.tabsLabel} className="scroll-mt-header border-b border-default bg-default">
        <ul className="flex justify-center px-2 sm:px-gutter md:gap-4 lg:gap-8">
          {tabs.map((tab) => {
            const selected = tab.id === category;
            return (
              <li key={tab.label} className="flex min-w-0 flex-1 md:flex-none">
                <LocaleLink
                  href={newsListHref({ category: tab.id, query })}
                  scroll={false}
                  aria-current={selected ? "page" : undefined}
                  className={cn(
                    "relative w-full px-0.5 py-4 text-center text-label-s whitespace-nowrap transition-colors duration-300 sm:text-label-m md:px-6 md:py-5 lg:px-8 lg:py-6 lg:text-label-l",
                    "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-(--border-color-strong) after:transition-opacity after:duration-300",
                    selected ? "text-primary after:opacity-100" : "text-tertiary after:opacity-0 hover:text-secondary",
                  )}
                >
                  {tab.label}
                </LocaleLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <MotionScope
        aria-labelledby="news-list-title"
        className="flex flex-col items-center gap-16 px-gutter pt-16 pb-section md:gap-20 md:pt-20 lg:gap-24 lg:pt-30"
      >
        <h2 id="news-list-title" className="sr-only">
          {t.listTitle.replace("{label}", tabs.find((tab) => tab.id === category)?.label ?? t.all)}
        </h2>

        <div className="flex w-full flex-col gap-8 md:gap-10 lg:gap-12">
          {/* Toolbar: 건수 + 검색 */}
          <Reveal
            order={1}
            className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between md:gap-8"
          >
            <p role="status" className="text-body-m text-secondary">
              {countBefore}
              <strong className="font-bold text-primary">{total.toLocaleString(locale)}</strong>
              {countAfter}
            </p>
            {/* 검색: GET 방식(/news?category=…&q=…). key로 주소가 바뀌면 입력값을 다시 맞춥니다. */}
            <Form
              key={listKey}
              action={searchAction}
              scroll={false}
              role="search"
              className="flex h-12 w-full items-center rounded-full border border-default pr-2 pl-6 transition-colors duration-300 focus-within:border-strong md:w-[360px]"
            >
              {category && <input type="hidden" name="category" value={category} />}
              <label htmlFor="news-search" className="sr-only">
                {t.searchLabel}
              </label>
              <input
                id="news-search"
                type="search"
                name="q"
                defaultValue={query}
                placeholder={t.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-body-s text-primary outline-none placeholder:text-tertiary [&::-webkit-search-cancel-button]:hidden"
              />
              <button
                type="submit"
                aria-label={t.searchButton}
                className="flex size-10 shrink-0 items-center justify-center rounded-full text-primary transition-colors duration-300 hover:bg-muted"
              >
                <Icon name="search" className="size-5" />
              </button>
            </Form>
          </Reveal>

          {pagePosts.length > 0 ? (
            <Reveal
              key={listKey}
              as="ul"
              preset="group"
              order={2}
              className="grid md:grid-cols-3 md:gap-x-4 md:gap-y-14 lg:gap-x-6 lg:gap-y-16"
            >
              {pagePosts.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </Reveal>
          ) : (
            <p className="border-y border-default py-20 text-center text-body-m text-tertiary md:py-24">
              {query ? t.noResults.replace("{query}", query) : t.empty}
            </p>
          )}
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          getHref={(p) => newsListHref({ category, query, page: p })}
          labels={news.pagination}
        />
      </MotionScope>
    </>
  );
}
