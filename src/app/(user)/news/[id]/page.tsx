// TODO: 뉴스 상세 (게시물 조회, generateMetadata로 제목 설정)
export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main id="main">
      <h1 className="sr-only">뉴스 상세 {id}</h1>
    </main>
  );
}
