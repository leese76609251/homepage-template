import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/common/Logo";
import { COMPANY } from "@/constants/company";
import { ADMIN_ROUTES } from "@/constants/routes";
import { isAdmin } from "@/lib/admin/session";

export const metadata: Metadata = { title: "로그인" };

/**
 * 관리자 로그인 — Figma '관리자 - 로그인'
 * 이미 로그인한 상태면 게시물 관리로 보냅니다. ?reason=expired 는 세션 만료로 돌아온 경우입니다.
 * 관리자 페이지는 스크롤 애니메이션을 쓰지 않습니다.
 */
export default async function AdminLoginPage({ searchParams }: PageProps<"/admin/login">) {
  if (await isAdmin()) redirect(ADMIN_ROUTES.posts);
  const { reason } = await searchParams;

  return (
    <main
      id="main"
      className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-subtle px-gutter py-12 md:py-16"
    >
      <div className="flex w-full max-w-120 flex-col gap-8 rounded-2xl border border-default bg-default p-6 sm:p-8 md:p-12">
        <div className="flex flex-col gap-6">
          <Logo />
          <div className="flex flex-col gap-2">
            <h1 className="text-heading-4 text-primary">관리자 로그인</h1>
            <p className="text-body-s text-secondary">홈페이지 관리를 위해 관리자 비밀번호를 입력해 주세요.</p>
          </div>
        </div>
        <LoginForm
          notice={reason === "expired" ? "로그인 시간이 만료되었습니다. 다시 로그인해 주세요." : undefined}
        />
      </div>
      <p className="text-center text-caption text-tertiary">
        © {new Date().getFullYear()} {COMPANY.ko.copyright} 관리자 전용 페이지입니다.
      </p>
    </main>
  );
}
