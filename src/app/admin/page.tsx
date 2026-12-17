import { redirect } from "next/navigation";
import { ADMIN_ROUTES } from "@/constants/routes";

// /admin 진입 시 게시물 관리로 이동합니다. 로그인하지 않았다면 게시물 관리에서 로그인 페이지로 다시 보냅니다.
export default function AdminIndexPage() {
  redirect(ADMIN_ROUTES.posts);
}
