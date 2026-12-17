"use client";

/**
 * 사용자 헤더 — Figma 'Header' (Theme=Dark / Light)
 *
 * - Dark: 투명 배경. 어두운 히어로·Sub Visual 위의 최초 상태입니다.
 * - Light: 흰 배경 + 하단 라인. 스크롤 후, 모바일 메뉴가 열렸을 때, SOLID_ROUTES 페이지에서 사용합니다.
 * - 헤더는 fixed로 콘텐츠 위에 겹칩니다. 상단 비주얼이 없는 페이지는 본문에 pt-header를 줍니다.
 * - lg 미만에서는 GNB 대신 메뉴 버튼과 전체 화면 메뉴를 표시합니다. (Figma '메뉴 열림 - 모바일')
 */
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Logo } from "@/components/common/Logo";
import { USER_NAV, USER_ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";

/** 상단 어두운 비주얼이 없어 처음부터 Light 헤더를 쓰는 경로 (회사소개, 뉴스 상세) */
const SOLID_ROUTES = [/^\/about$/, /^\/news\/[^/]+$/];

/** 페이지가 조금이라도 스크롤되었는지 (서버 렌더링에서는 false) */
function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
const getScrolled = () => window.scrollY > 0;
const getServerScrolled = () => false;

const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function Header() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
  const [menuOpen, setMenuOpen] = useState(false);

  const solid = SOLID_ROUTES.some((pattern) => pattern.test(pathname));
  const light = solid || scrolled || menuOpen;
  const closeMenu = () => setMenuOpen(false);

  // 모바일 메뉴가 열려 있는 동안 배경 스크롤을 막고, Esc로 닫습니다.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        light ? "border-default bg-default text-primary" : "border-white/20 bg-transparent text-inverse",
      )}
    >
      <div className="flex h-header items-center justify-between px-gutter">
        <div className="flex items-center gap-16 xl:gap-30">
          <Logo color={light ? "default" : "inverse"} />
          <nav aria-label="주 메뉴" className="hidden lg:block">
            <ul className="flex gap-10 text-label-l xl:gap-16">
              {USER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className="transition-colors duration-300 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-6 lg:gap-8">
          <LanguageSwitch light={light} className="hidden sm:flex" />
          {/* Button의 inline-flex와 겹치지 않도록 표시 여부는 바깥 요소에서 제어합니다. */}
          <div className="hidden lg:block">
            <Button href={USER_ROUTES.contact} variant={light ? "primary" : "outline-inverse"} size="medium" className="w-40">
              문의하기
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            className="-mr-2 inline-flex size-10 items-center justify-center lg:hidden"
          >
            <Icon name={menuOpen ? "close" : "menu"} className="size-7" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="flex h-[calc(100svh-var(--spacing-header))] flex-col gap-10 overflow-y-auto px-gutter pt-8 pb-12 lg:hidden"
        >
          <nav aria-label="모바일 메뉴">
            <ul className="flex flex-col gap-6 text-heading-4">
              {USER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className="aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex items-center justify-between gap-6">
            <LanguageSwitch light className="flex sm:hidden" />
            <Link
              href={USER_ROUTES.contact}
              onClick={closeMenu}
              // Button(medium · 모바일 small)과 같은 모양. 누르면 메뉴를 닫아야 해서 Link로 직접 그립니다.
              className="inline-flex items-center gap-2 rounded-full bg-inverse px-4 py-2 text-label-s text-inverse md:h-12 md:px-6 md:text-label-m"
            >
              문의하기
              <Icon name="arrow_forward" className="size-4.5 md:size-5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

/** KR / EN 표시. display(flex/hidden)는 className으로 지정합니다. TODO: 다국어 라우트가 생기면 각 항목을 링크로 바꿉니다. */
function LanguageSwitch({ light, className }: { light: boolean; className?: string }) {
  return (
    <p className={cn("items-center gap-2 text-label-s", className)}>
      <span lang="ko" aria-current="true">
        KR
      </span>
      <span aria-hidden className={light ? "text-secondary" : "text-inverse-secondary"}>
        /
      </span>
      <span lang="en" className={light ? "text-secondary" : "text-inverse-secondary"}>
        EN
      </span>
    </p>
  );
}
