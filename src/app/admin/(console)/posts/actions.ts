"use server";

/**
 * 게시물 관리 서버 액션
 *   deletePosts([3, 5])          — 목록 선택 삭제·행 삭제 버튼 (PostTable)
 *   savePost(null | 3, …)        — 작성·수정 화면 저장 (PostForm, 누른 버튼의 status로 임시저장/게시)
 * 로그인 확인은 데이터 함수(lib/admin/posts.ts) 안에서 합니다.
 * 사용자 뉴스 화면은 요청마다 D1을 읽으므로 따로 새로 고칠 필요가 없습니다.
 */
import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { ADMIN_ROUTES } from "@/constants/routes";
import { deletePostRows, insertPost, MissingMediaError, updatePost } from "@/lib/admin/posts";
import { validatePost, type PostField } from "@/lib/post";

const MAX_DELETE = 100;

export async function deletePosts(ids: number[]): Promise<{ deleted: number } | { error: string }> {
  // 화면에서 온 값이라 숫자만 골라냅니다.
  const valid = [...new Set(ids)].filter((id) => Number.isInteger(id) && id > 0).slice(0, MAX_DELETE);
  if (valid.length === 0) return { error: "삭제할 게시물을 선택해 주세요." };

  try {
    const deleted = await deletePostRows(valid);
    revalidatePath(ADMIN_ROUTES.posts);
    return { deleted };
  } catch (error) {
    unstable_rethrow(error); // 로그인 만료로 인한 이동(redirect)은 그대로 진행
    console.error("[admin] 게시물 삭제 실패", error);
    return { error: "삭제하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  }
}

export type PostFormState = {
  status: "idle" | "saved" | "error";
  message?: string;
  fieldErrors?: Partial<Record<PostField, string>>;
};

/**
 * 게시물 저장. id가 null이면 새로 만듭니다.
 * - 게시하기: 목록(?saved=published)으로 이동합니다.
 * - 임시저장: 이어서 쓸 수 있게 수정 화면에 머뭅니다(새 글은 만들어진 수정 화면 ?saved=draft 으로 이동).
 */
export async function savePost(id: number | null, _prev: PostFormState, formData: FormData): Promise<PostFormState> {
  const { data, fieldErrors } = validatePost(formData);
  if (!data) return { status: "error", message: "입력 내용을 확인해 주세요.", fieldErrors };

  let createdId: number | null = null;
  try {
    if (id === null) {
      createdId = await insertPost(data);
    } else if (!(await updatePost(id, data))) {
      return { status: "error", message: "게시물을 찾을 수 없습니다. 이미 삭제되었을 수 있습니다." };
    }
    revalidatePath(ADMIN_ROUTES.posts, "layout");
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof MissingMediaError) return { status: "error", message: error.message };
    console.error("[admin] 게시물 저장 실패", error);
    return { status: "error", message: "저장하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  }

  if (data.status === "published") redirect(`${ADMIN_ROUTES.posts}?saved=published`);
  if (createdId !== null) redirect(`${ADMIN_ROUTES.postEdit(createdId)}?saved=draft`);
  return { status: "saved", message: "임시저장했습니다." };
}
