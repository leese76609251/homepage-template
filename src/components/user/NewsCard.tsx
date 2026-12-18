/**
 * 뉴스 카드 — Figma 'News Card' (썸네일 16:10 + 카테고리 + 제목 + 날짜)
 * 모바일(md 미만)은 Figma 'Mobile/News Card'처럼 썸네일 없이 아래 선으로 구분되는 목록입니다. 부모 grid는 모바일 간격 없이(md:gap-*) 씁니다.
 * 메인 News · 뉴스 목록 · 뉴스 상세 '다른 소식'에서 씁니다.
 * Reveal preset="group" as="ul" 안에서 <li>로 렌더링됩니다.
 *
 *   <Reveal as="ul" preset="group" order={2}>
 *     {posts.map((post) => <NewsCard key={post.id} post={post} />)}
 *   </Reveal>
 *
 * - headingLevel: 카드 제목 태그. 섹션 제목(h2) 아래면 h3(기본), 페이지 제목(h1) 바로 아래면 h2.
 * - animated={false}: 애니메이션 없이 일반 <li>로 렌더링합니다(Reveal group 밖에서 쓸 때).
 */
import Image from "next/image";
import { LocaleLink } from "@/components/common/LocaleLink";
import { USER_ROUTES } from "@/constants/routes";
import { formatNewsDate, getCategoryLabel, type NewsListItem } from "@/constants/news";
import { getLocale } from "@/lib/i18n/server";
import { RevealItem } from "@/lib/motion";
import { isMediaUrl } from "@/lib/upload";

export interface NewsCardProps {
  post: NewsListItem;
  headingLevel?: "h2" | "h3";
  /** false면 Reveal group 밖에서 애니메이션 없이 씁니다. (기본 true) */
  animated?: boolean;
}

export async function NewsCard({ post, headingLevel: Heading = "h3", animated = true }: NewsCardProps) {
  const locale = await getLocale();
  const content = (
    <LocaleLink href={USER_ROUTES.newsDetail(post.id)} className="group flex flex-col py-5 md:gap-5 md:py-0 lg:gap-6">
      <div className="relative hidden aspect-[464/290] overflow-hidden md:block rounded-2xl bg-muted">
        {/* 썸네일이 없으면 회색 상자만 보입니다. 모바일에서는 숨겨져 이미지를 내려받지 않습니다(lazy). */}
        {post.image && (
          <Image
            src={post.image}
            alt=""
            fill
            unoptimized={isMediaUrl(post.image)}
            sizes="33vw"
            className="object-cover transition-transform duration-(--duration-motion) ease-motion group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-label-m text-accent">{getCategoryLabel(post.category, locale)}</span>
        <Heading className="line-clamp-2 text-title-2 text-primary">{post.title}</Heading>
        <time dateTime={post.date} className="text-caption text-tertiary">
          {formatNewsDate(post.date, locale)}
        </time>
      </div>
    </LocaleLink>
  );
  const itemClass = "border-b border-default md:border-b-0";
  return animated ? (
    <RevealItem as="li" className={itemClass}>
      {content}
    </RevealItem>
  ) : (
    <li className={itemClass}>{content}</li>
  );
}
