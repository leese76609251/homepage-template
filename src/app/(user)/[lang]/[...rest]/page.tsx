import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "@/lib/i18n/server";

// 없는 주소 — 언어 안의 어떤 페이지에도 맞지 않는 주소(/abc, /en/abc)를 받아 그 언어의 404(../not-found.tsx)를 보여 줍니다.
// 이 파일이 없으면 Next.js 기본 404(영어, 헤더·푸터 없음)가 나옵니다.
export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).notFound.title });

export default function UnknownPage() {
  notFound();
}
