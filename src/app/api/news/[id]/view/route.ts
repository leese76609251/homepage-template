/**
 * 뉴스 조회수 올리기 — POST /api/news/23/view (NewsViewCounter가 상세 화면을 열 때 한 번 호출)
 * 페이지를 그리는 중에 올리지 않는 이유: 링크 미리 불러오기(prefetch)로도 화면이 그려져 조회수가 부풀기 때문입니다.
 */
import { recordNewsView } from "@/lib/news";

export async function POST(_request: Request, { params }: RouteContext<"/api/news/[id]/view">) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return new Response(null, { status: 404 });
  const counted = await recordNewsView(Number(id));
  return new Response(null, { status: counted ? 204 : 404 });
}
