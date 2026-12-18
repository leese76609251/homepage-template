import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { ArticleSection } from "@/components/user/news/ArticleSection";
import { NewsViewCounter } from "@/components/user/news/NewsViewCounter";
import { RelatedSection } from "@/components/user/news/RelatedSection";
import { DEFAULT_LOCALE, localePath } from "@/constants/locales";
import { USER_ROUTES } from "@/constants/routes";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { getAdjacentNews, getLatestNews, getNewsPost } from "@/lib/news";
import { richTextToPlain } from "@/lib/rich-text";

/**
 * 숫자 id만 받습니다. 그 밖의 값, 없는 게시물, 임시저장 글은 404입니다. 메타데이터와 본문이 한 번만 조회하도록 cache로 묶습니다.
 * 지금 언어의 버전이 없는 글(영어 버전을 쓰지 않은 글을 KR/EN 전환으로 연 경우 등)은 그 언어의 뉴스 목록으로 보냅니다.
 */
const findPost = cache(async (id: string) => {
  if (!/^\d+$/.test(id)) return null;
  const locale = await getLocale();
  const post = await getNewsPost(Number(id), locale);
  if (!post && locale !== DEFAULT_LOCALE && (await getNewsPost(Number(id), DEFAULT_LOCALE)))
    redirect(localePath(locale, USER_ROUTES.news));
  return post;
});

export async function generateMetadata({ params }: PageProps<"/[lang]/news/[id]">): Promise<Metadata> {
  const post = await findPost((await params).id);
  const t = await getMessages();
  if (!post) return { title: t.notFound.title };
  const lead = richTextToPlain(post.body, 160);
  // 버전이 있는 언어끼리만 서로 연결합니다(영어 버전이 없는 글은 한국어 주소만). 썸네일이 없으면 대표 공유 이미지.
  return pageMetadata({
    path: USER_ROUTES.newsDetail(post.id),
    title: post.title,
    description: lead || t.news.metaDescription.replace("{title}", post.title),
    locales: post.locales,
    image: post.image,
    publishedTime: post.date,
  });
}

// 뉴스 상세 — Figma '뉴스 상세' 프레임 (Article Section → Related). 상단 비주얼이 없어 헤더는 밝은 테마입니다.
export default async function NewsDetailPage({ params }: PageProps<"/[lang]/news/[id]">) {
  const post = await findPost((await params).id);
  if (!post) notFound();
  const { prev, next } = await getAdjacentNews(post);
  const related = await getLatestNews(post.locale, 3, [post.id, prev?.id ?? 0, next?.id ?? 0]);

  return (
    // 상단 비주얼이 없는 페이지: fixed 헤더 높이만큼 본문을 내립니다.
    <main id="main" className="pt-header">
      <NewsViewCounter id={post.id} />
      <ArticleSection post={post} prev={prev} next={next} />
      <RelatedSection posts={related} />
    </main>
  );
}
