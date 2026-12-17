import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/posts/PostForm";
import { getPostForEdit } from "@/lib/admin/posts";
import { requireAdmin } from "@/lib/admin/session";
import { todayKst } from "@/lib/date";

export const metadata: Metadata = { title: "게시물 수정" };

/**
 * 게시물 수정 — 작성 화면과 같은 폼(PostForm)을 씁니다. 숫자 id만 받고, 없는 게시물은 404입니다.
 * ?saved=draft: 새 글을 임시저장한 직후 결과 문구를 보여 줍니다(게시하면 목록으로 이동).
 */
export default async function AdminPostEditPage({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  await requireAdmin();
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const post = await getPostForEdit(Number(id));
  if (!post) notFound();
  const { saved } = await searchParams;

  return (
    <main id="main" className="p-4 sm:p-6 lg:p-12">
      {/* 다른 게시물로 이동하면 편집기·입력칸을 새로 그립니다. */}
      <PostForm
        key={post.id}
        post={post}
        today={todayKst()}
        savedMessage={saved === "draft" ? "임시저장했습니다." : undefined}
      />
    </main>
  );
}
