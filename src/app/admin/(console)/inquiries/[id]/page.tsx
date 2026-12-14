// TODO: 문의 상세
export default async function AdminInquiryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main id="main">
      <h1 className="sr-only">문의 상세 {id}</h1>
    </main>
  );
}
