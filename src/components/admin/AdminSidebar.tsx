"use client";

/**
 * 관리자 사이드바 — Figma 'Admin Sidebar' (Brand / Nav / 홈페이지 바로가기·로그아웃)
 *
 *   <AdminSidebar newInquiryCount={3} />
 *
 * - 메뉴는 constants/routes.ts의 ADMIN_NAV. 현재 주소에 해당하는 메뉴가 Active로 보입니다.
 * - 문의 관리 옆 배지 = 미확인 문의 건수(0이면 숨김).
 * - lg 이상: 왼쪽 고정 세로 막대(w-sidebar). lg 미만: 위쪽 가로 막대로 바뀌고 하단 메뉴는 아이콘만 보입니다.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/login/actions";
import { Icon, type IconName } from "@/components/common/Icon";
import { Logo } from "@/components/common/Logo";
import { ADMIN_NAV, ADMIN_ROUTES, USER_ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";

const itemClass =
  "flex h-12 shrink-0 items-center gap-3 rounded-lg px-4 text-label-m transition-colors duration-300 hover:bg-inverse-subtle hover:text-inverse";

export function AdminSidebar({ newInquiryCount }: { newInquiryCount: number }) {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col gap-4 bg-inverse px-4 py-4 sm:px-6 lg:sticky lg:top-0 lg:h-dvh lg:w-sidebar lg:shrink-0 lg:justify-between lg:gap-0 lg:py-8">
      <div className="flex flex-col gap-4 lg:gap-12">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1 lg:gap-2 lg:pl-4">
            <Logo color="inverse" href={ADMIN_ROUTES.root} label="LEESE 관리자 홈" />
            <p className="text-eyebrow text-inverse-secondary">ADMIN CONSOLE</p>
          </div>
          {/* lg 미만: 아이콘만 */}
          <UtilityLinks compact className="flex gap-1 lg:hidden" />
        </div>

        <nav aria-label="관리자 메뉴">
          <ul className="-mx-1 flex gap-1 overflow-x-auto px-1 lg:mx-0 lg:flex-col lg:px-0">
            {ADMIN_NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const count = item.href === ADMIN_ROUTES.inquiries ? newInquiryCount : 0;
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(itemClass, active ? "bg-inverse-subtle text-inverse" : "text-inverse-secondary")}
                  >
                    <Icon name={item.icon} className="size-5" />
                    <span className="flex-1 whitespace-nowrap">{item.label}</span>
                    {count > 0 && (
                      <span className="min-w-6 rounded-full bg-accent px-2 text-center text-label-s text-inverse">
                        {count}
                        <span className="sr-only">건 미확인</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <UtilityLinks className="hidden flex-col gap-1 border-t border-inverse pt-6 lg:flex" />
    </aside>
  );
}

/** 홈페이지 바로가기 · 로그아웃 */
function UtilityLinks({ compact = false, className }: { compact?: boolean; className?: string }) {
  const linkClass = cn(
    itemClass,
    "text-inverse-secondary",
    compact && "size-10 h-10 justify-center gap-0 px-0",
  );
  const label = (icon: IconName, text: string) => (
    <>
      <Icon name={icon} className="size-5" />
      <span className={compact ? "sr-only" : "flex-1 text-left"}>{text}</span>
    </>
  );

  return (
    <div className={className}>
      <a href={USER_ROUTES.home} target="_blank" rel="noopener" className={linkClass}>
        {label("open_in_new", "홈페이지 바로가기")}
        <span className="sr-only">(새 창)</span>
      </a>
      <form action={logout}>
        <button type="submit" className={cn(linkClass, !compact && "w-full")}>
          {label("logout", "로그아웃")}
        </button>
      </form>
    </div>
  );
}
