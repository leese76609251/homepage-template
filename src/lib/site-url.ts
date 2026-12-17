/**
 * 지금 접속한 사이트 주소 (서버 전용) — 공유 미리보기(OG)처럼 전체 주소가 필요한 곳에 씁니다.
 *
 *   metadataBase: await getSiteUrl()     "/images/a.jpg" → "https://접속한주소/images/a.jpg"
 *
 * 요청의 호스트를 쓰므로 workers.dev 주소든 나중에 연결한 도메인이든 따로 설정하지 않아도 됩니다.
 * 요청 때 그리는 페이지에서만 쓰세요. 정적 페이지에서 쓰면 그 페이지도 요청 때마다 그리게 됩니다.
 */
import { headers } from "next/headers";

export async function getSiteUrl(): Promise<URL> {
  const list = await headers();
  const host = list.get("host") ?? "localhost:3000";
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  return new URL(`${isLocal ? "http" : "https"}://${host}`);
}
