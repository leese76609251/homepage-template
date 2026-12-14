import type { Metadata } from "next";

export const metadata: Metadata = { title: "뉴스" };

// TODO: 페이지 섹션 구성 (뉴스)
export default function NewsPage() {
  return (
    <main id="main">
      <h1 className="sr-only">뉴스</h1>
    </main>
  );
}
