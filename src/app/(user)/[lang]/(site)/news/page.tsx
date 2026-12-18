import type { Metadata } from "next";
import { NewsBoard } from "@/components/user/news/NewsBoard";
import { SubVisual } from "@/components/user/SubVisual";
import { isNewsCategory } from "@/constants/news";
import { USER_ROUTES } from "@/constants/routes";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages();
  return pageMetadata({ path: USER_ROUTES.news, title: t.nav.news, description: t.news.description });
}

/** ?q=a&q=b 처럼 여러 번 오면 첫 값만 씁니다. */
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

// 뉴스 — Figma '뉴스' 프레임 (Sub Visual → Category Tab → Board). Contact Banner는 없습니다.
// 주소 조건: ?category=notice|press|story &q=검색어 &page=2 — 잘못된 값은 전체·1페이지로 처리합니다.
// 이미지 출처: public/images/news/ (Unsplash License) — sub-visual-papers.webp https://unsplash.com/photos/HeNrEdA4Zp4
//   게시물 이미지 출처는 seeds/posts.sql 머리말에 적었습니다. 게시물 데이터는 D1(lib/news.ts)에서 읽습니다.
export default async function NewsPage({ searchParams }: PageProps<"/[lang]/news">) {
  const params = await searchParams;
  const t = await getMessages();
  const category = first(params.category);
  const page = Number.parseInt(first(params.page) ?? "", 10);

  return (
    <main id="main">
      <SubVisual
        title={t.nav.news}
        description={t.news.description}
        image="/images/news/sub-visual-papers.webp"
      />
      <NewsBoard
        category={isNewsCategory(category) ? category : undefined}
        query={first(params.q)?.trim() ?? ""}
        page={Number.isNaN(page) ? 1 : page}
      />
    </main>
  );
}
