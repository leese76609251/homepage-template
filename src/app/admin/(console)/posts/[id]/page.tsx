// TODO: 게시물 수정 (Tiptap 편집기, 작성 화면과 폼 공유)
export default async function AdminPostEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main id="main">
      <h1 className="sr-only">게시물 수정 {id}</h1>
    </main>
  );
}
