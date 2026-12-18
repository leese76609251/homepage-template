/**
 * 뉴스 상세 하단 '다른 소식' — Figma '뉴스 상세' > Related
 *
 *   <RelatedSection posts={await getLatestNews(post.locale, 3, [post.id, prev?.id ?? 0, next?.id ?? 0])} />
 *
 * - 애니메이션 없음(사용자 요청으로 Figma 주석의 single·group 효과를 제거했습니다).
 */
import { NewsCard } from "@/components/user/NewsCard";
import { SectionTitle } from "@/components/user/SectionTitle";
import type { NewsListItem } from "@/constants/news";
import { getMessages } from "@/lib/i18n/server";

export async function RelatedSection({ posts }: { posts: NewsListItem[] }) {
  if (posts.length === 0) return null;
  const t = (await getMessages()).news.related;

  return (
    <section
      aria-labelledby="news-related-title"
      className="flex flex-col gap-8 bg-subtle px-gutter py-20 md:gap-10 md:py-24 lg:gap-12 lg:py-30"
    >
      <SectionTitle id="news-related-title" eyebrow="MORE NEWS" title={t.title} />
      <ul className="grid md:grid-cols-3 md:gap-4 lg:gap-6">
        {posts.map((post) => (
          <NewsCard key={post.id} post={post} animated={false} />
        ))}
      </ul>
    </section>
  );
}
