import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getNewInquiryCount } from "@/lib/admin/inquiries";
import { requireAdmin } from "@/lib/admin/session";

// 로그인 후 관리자 화면 공통 레이아웃: 사이드바(lg 이상 왼쪽 고정, 미만은 위쪽 막대) + 콘텐츠
// - 로그인 확인: 여기서 한 번 하고, 각 page.tsx·서버 액션·데이터 함수에서도 반드시 requireAdmin()을 호출합니다.
//   (레이아웃은 같은 그룹 안에서 페이지를 옮길 때 다시 실행되지 않아 이것만으로는 부족합니다)
// - 미확인 배지는 서버 액션에서 revalidatePath(ADMIN_ROUTES.root, "layout")로 새로 고칩니다.
export default async function AdminConsoleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await requireAdmin();
  const newInquiryCount = await getNewInquiryCount();

  return (
    <div className="min-h-dvh bg-subtle lg:flex">
      <AdminSidebar newInquiryCount={newInquiryCount} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
