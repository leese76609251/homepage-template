import type { Metadata } from "next";
import { PostForm } from "@/components/admin/posts/PostForm";
import { requireAdmin } from "@/lib/admin/session";
import { todayKst } from "@/lib/date";

export const metadata: Metadata = { title: "게시물 작성" };

/** 게시물 작성 — Figma '관리자 - 게시물 작성'. 게시하면 목록으로, 임시저장하면 수정 화면(/admin/posts/{id})으로 이동합니다. */
export default async function AdminPostNewPage() {
  await requireAdmin();
  return (
    <main id="main" className="p-4 sm:p-6 lg:p-12">
      <PostForm post={null} today={todayKst()} />
    </main>
  );
}
