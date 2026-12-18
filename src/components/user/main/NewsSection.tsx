/**
 * 메인 뉴스 — Figma 메인 > News
 * 지금 언어의 최신 게시물 3개를 보여 줍니다(데이터: D1 posts, lib/news.ts). 게시물이 없으면 안내 문구를 보여 줍니다.
 */
import { Button } from "@/components/common/Button";
import { NewsCard } from "@/components/user/NewsCard";
import { SectionTitle } from "@/components/user/SectionTitle";
import { USER_ROUTES } from "@/constants/routes";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { getLatestNews } from "@/lib/news";

export async function NewsSection() {
  const messages = await getMessages();
  const t = messages.home.news;
  const posts = await getLatestNews(await getLocale(), 3);
  return (
    <MotionScope aria-labelledby="news-title" className="flex flex-col gap-10 bg-default px-gutter py-section md:gap-12 lg:gap-16">
      <Reveal
        preset="group"
        order={1}
        className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between"
      >
        <RevealItem>
          <SectionTitle
            id="news-title"
            eyebrow="NEWS"
            title={t.title}
            description={t.description}
          />
        </RevealItem>
        <RevealItem>
          <Button href={USER_ROUTES.news} variant="outline" size="medium" mobileSize="small" icon="add">
            {t.more}
          </Button>
        </RevealItem>
      </Reveal>

      {posts.length > 0 ? (
        <Reveal as="ul" preset="group" order={2} className="grid md:grid-cols-3 md:gap-4 lg:gap-6">
          {posts.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </Reveal>
      ) : (
        <p className="border-y border-default py-20 text-center text-body-m text-tertiary md:py-24">
          {messages.news.board.empty}
        </p>
      )}
    </MotionScope>
  );
}
