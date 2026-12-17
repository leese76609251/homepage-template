import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArticleSection } from "@/components/user/news/ArticleSection";
import { NewsViewCounter } from "@/components/user/news/NewsViewCounter";
import { RelatedSection } from "@/components/user/news/RelatedSection";
import { getAdjacentNews, getLatestNews, getNewsPost } from "@/lib/news";
import { richTextToPlain } from "@/lib/rich-text";
import { getSiteUrl } from "@/lib/site-url";

/** 숫자 id만 받습니다. 그 밖의 값, 없는 게시물, 임시저장 글은 404입니다. 메타데이터와 본문이 한 번만 조회하도록 cache로 묶습니다. */
const findPost = cache(async (id: string) => (/^\d+$/.test(id) ? getNewsPost(Number(id)) : null));

export async function generateMetadata({ params }: PageProps<"/news/[id]">): Promise<Metadata> {
  const post = await findPost((await params).id);
  if (!post) return { title: "뉴스" };
  const lead = richTextToPlain(post.body, 160);
  return {
    metadataBase: await getSiteUrl(), // 공유 이미지 주소를 전체 주소로 만듭니다.
    title: post.title,
    description: lead || `LEESE 뉴스 · ${post.title}`,
    openGraph: {
      title: post.title,
      images: post.image ? [post.image] : undefined,
      type: "article",
      publishedTime: post.date,
    },
  };
}

// 뉴스 상세 — Figma '뉴스 상세' 프레임 (Article Section → Related). 상단 비주얼이 없어 헤더는 밝은 테마입니다.
export default async function NewsDetailPage({ params }: PageProps<"/news/[id]">) {
  const post = await findPost((await params).id);
  if (!post) notFound();
  const { prev, next } = await getAdjacentNews(post);
  const related = await getLatestNews(3, [post.id, prev?.id ?? 0, next?.id ?? 0]);

  return (
    // 상단 비주얼이 없는 페이지: fixed 헤더 높이만큼 본문을 내립니다.
    <main id="main" className="pt-header">
      <NewsViewCounter id={post.id} />
      <ArticleSection post={post} prev={prev} next={next} />
      <RelatedSection posts={related} />
    </main>
  );
}
