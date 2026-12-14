import type { Metadata } from "next";

export const metadata: Metadata = { title: "회사소개" };

// TODO: 페이지 섹션 구성 (회사소개)
export default function AboutPage() {
  return (
    <main id="main">
      <h1 className="sr-only">회사소개</h1>
    </main>
  );
}
