/**
 * 메인 뉴스 — Figma 메인 > News
 * 최신 게시물 3개를 보여 줍니다(데이터: D1 posts, lib/news.ts).
 */
import { Button } from "@/components/common/Button";
import { NewsCard } from "@/components/user/NewsCard";
import { SectionTitle } from "@/components/user/SectionTitle";
import { USER_ROUTES } from "@/constants/routes";
import { MotionScope, Reveal, RevealItem } from "@/lib/motion";
import { getLatestNews } from "@/lib/news";

export async function NewsSection() {
  const posts = await getLatestNews(3);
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
            title="LEESE 소식"
            description="공지사항, 보도자료 등 LEESE의 새로운 소식을 전해드립니다."
          />
        </RevealItem>
        <RevealItem>
          <Button href={USER_ROUTES.news} variant="outline" size="medium" mobileSize="small" icon="add">
            더보기
          </Button>
        </RevealItem>
      </Reveal>

      <Reveal as="ul" preset="group" order={2} className="grid md:grid-cols-3 md:gap-4 lg:gap-6">
        {posts.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </Reveal>
    </MotionScope>
  );
}
