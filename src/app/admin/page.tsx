import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/constants/routes";

// /admin 진입 시 게시물 관리로 이동합니다. (로그인 확인은 인증 구현 시 추가)
export default function AdminIndexPage() {
  redirect(ADMIN_ROUTES.posts);
}
