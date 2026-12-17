"use server";

/**
 * 문의 관리 서버 액션
 *   deleteInquiries([3, 5])          — 목록 선택 삭제 (InquiryTable)
 *   deleteInquiry(48)                — 상세에서 삭제 후 목록으로 이동 (InquiryDeleteButton)
 *   saveInquiryManagement(48, …)     — 상세 '처리 관리' 저장 (InquiryManageForm, useActionState)
 * 로그인 확인은 데이터 함수(lib/admin/inquiries.ts) 안에서 합니다.
 */
import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { INQUIRY_MANAGERS, INQUIRY_MEMO_MAX, isInquiryStatus } from "@/constants/inquiry";
import { ADMIN_ROUTES } from "@/constants/routes";
import { deleteInquiryRows, updateInquiryManagement } from "@/lib/admin/inquiries";

const MAX_DELETE = 100;

/** 목록·상세·사이드바 미확인 배지를 함께 새로 그립니다. */
const refreshAdmin = () => revalidatePath(ADMIN_ROUTES.root, "layout");

export async function deleteInquiries(ids: number[]): Promise<{ deleted: number } | { error: string }> {
  // 화면에서 온 값이라 숫자만 골라냅니다.
  const valid = [...new Set(ids)].filter((id) => Number.isInteger(id) && id > 0).slice(0, MAX_DELETE);
  if (valid.length === 0) return { error: "삭제할 문의를 선택해 주세요." };

  try {
    const deleted = await deleteInquiryRows(valid);
    refreshAdmin();
    return { deleted };
  } catch (error) {
    unstable_rethrow(error); // 로그인 만료로 인한 이동(redirect)은 그대로 진행
    console.error("[admin] 문의 삭제 실패", error);
    return { error: "삭제하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  }
}

export async function deleteInquiry(id: number): Promise<{ error: string }> {
  const result = await deleteInquiries([id]);
  if ("error" in result) return result;
  redirect(ADMIN_ROUTES.inquiries);
}

export type InquiryManageState = { status: "idle" | "saved" | "unchanged" | "error"; message?: string };

export async function saveInquiryManagement(
  id: number,
  _prev: InquiryManageState,
  formData: FormData,
): Promise<InquiryManageState> {
  const status = formData.get("status");
  const manager = String(formData.get("manager") ?? "");
  const memo = String(formData.get("memo") ?? "").trim();

  if (!isInquiryStatus(status)) return { status: "error", message: "처리 상태를 선택해 주세요." };
  // 목록에 없는 담당자는 받지 않습니다. 단, 목록에서 빠졌어도 이미 저장된 이름(current)은 유지할 수 있게 둡니다.
  const currentManager = String(formData.get("currentManager") ?? "");
  if (manager && !INQUIRY_MANAGERS.some((m) => m === manager) && manager !== currentManager)
    return { status: "error", message: "담당자를 목록에서 선택해 주세요." };
  if (memo.length > INQUIRY_MEMO_MAX)
    return { status: "error", message: `메모는 ${INQUIRY_MEMO_MAX.toLocaleString("ko-KR")}자 이내로 입력해 주세요.` };

  try {
    const events = await updateInquiryManagement(id, { status, manager: manager || null, memo: memo || null });
    if (events === null) return { status: "error", message: "문의를 찾을 수 없습니다. 이미 삭제되었을 수 있습니다." };
    if (events.length === 0) return { status: "unchanged", message: "바뀐 내용이 없습니다." };
    refreshAdmin();
    return { status: "saved", message: "저장했습니다." };
  } catch (error) {
    unstable_rethrow(error);
    console.error("[admin] 문의 처리 관리 저장 실패", error);
    return { status: "error", message: "저장하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  }
}
