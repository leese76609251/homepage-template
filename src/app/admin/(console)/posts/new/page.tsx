import type { Metadata } from "next";

export const metadata: Metadata = { title: "게시물 작성" };

// TODO: 페이지 섹션 구성 (게시물 작성)
export default function AdminPostNewPage() {
  return (
    <main id="main">
      <h1 className="sr-only">게시물 작성</h1>
    </main>
  );
}
