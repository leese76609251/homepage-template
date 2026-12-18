"use client";

/**
 * 사용자 헤더 — Figma 'Header' (Theme=Dark / Light)
 *
 * - Dark: 투명 배경. 어두운 히어로·Sub Visual 위의 최초 상태입니다.
 * - Light: 흰 배경 + 하단 라인. 스크롤 후, 모바일 메뉴가 열렸을 때, SOLID_ROUTES 페이지에서 사용합니다.
 * - 헤더는 fixed로 콘텐츠 위에 겹칩니다. 상단 비주얼이 없는 페이지는 본문에 pt-header를 줍니다.
 * - KR / EN을 누르면 같은 페이지의 다른 언어로 이동합니다. 뉴스 상세는 같은 글의 다른 언어 버전으로 가고, 그 버전이 없으면 상세 화면이 그 언어의 목록으로 보냅니다.
 * - lg 미만에서는 GNB 대신 메뉴 버튼과 전체 화면 메뉴를 표시합니다. (Figma '메뉴 열림 - 모바일')
 */
import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { LocaleLink } from "@/components/common/LocaleLink";
import { Logo } from "@/components/common/Logo";
import { LOCALE_LABELS, LOCALES, localePath, stripLocale } from "@/constants/locales";
import { USER_NAV, USER_ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { Messages } from "@/messages";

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

export interface HeaderProps {
  text: Messages["header"] & { nav: Messages["nav"]; home: string };
}

export function Header({ text }: HeaderProps) {
  const pathname = stripLocale(usePathname());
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
          <Logo color={light ? "default" : "inverse"} label={text.home} />
          <nav aria-label={text.mainMenu} className="hidden lg:block">
            <ul className="flex gap-10 text-label-l xl:gap-16">
              {USER_NAV.map((item) => (
                <li key={item.href}>
                  <LocaleLink
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className="transition-colors duration-300 hover:text-accent"
                  >
                    {text.nav[item.id]}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-6 lg:gap-8">
          <LanguageSwitch label={text.language} pathname={pathname} light={light} className="hidden sm:flex" />
          {/* Button의 inline-flex와 겹치지 않도록 표시 여부는 바깥 요소에서 제어합니다. */}
          <div className="hidden lg:block">
            <Button href={USER_ROUTES.contact} variant={light ? "primary" : "outline-inverse"} size="medium" className="w-40">
              {text.nav.contact}
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? text.closeMenu : text.openMenu}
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
          <nav aria-label={text.mobileMenu}>
            <ul className="flex flex-col gap-6 text-heading-4">
              {USER_NAV.map((item) => (
                <li key={item.href}>
                  <LocaleLink
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className="aria-[current=page]:text-accent"
                  >
                    {text.nav[item.id]}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex items-center justify-between gap-6">
            <LanguageSwitch label={text.language} pathname={pathname} light className="flex sm:hidden" />
            <LocaleLink
              href={USER_ROUTES.contact}
              onClick={closeMenu}
              // Button(medium · 모바일 small)과 같은 모양. 누르면 메뉴를 닫아야 해서 링크로 직접 그립니다.
              className="inline-flex items-center gap-2 rounded-full bg-inverse px-4 py-2 text-label-s text-inverse md:h-12 md:px-6 md:text-label-m"
            >
              {text.nav.contact}
              <Icon name="arrow_forward" className="size-4.5 md:size-5" />
            </LocaleLink>
          </div>
        </div>
      )}
    </header>
  );
}

/** KR / EN 언어 전환. pathname은 언어를 뺀 지금 주소, display(flex/hidden)는 className으로 지정합니다. */
function LanguageSwitch({
  label,
  pathname,
  light,
  className,
}: {
  label: string;
  pathname: string;
  light: boolean;
  className?: string;
}) {
  const current = useLocale();
  const mutedClass = light ? "text-secondary" : "text-inverse-secondary";

  return (
    <nav aria-label={label} className={cn("items-center gap-2 text-label-s", className)}>
      {LOCALES.map((locale, index) => (
        <Fragment key={locale}>
          {index > 0 && (
            <span aria-hidden className={mutedClass}>
              /
            </span>
          )}
          {locale === current ? (
            <span aria-current="true">{LOCALE_LABELS[locale]}</span>
          ) : (
            // 글자가 작아 누르는 영역만 사방으로 넓힙니다(::after).
            <Link
              href={localePath(locale, pathname)}
              hrefLang={locale}
              className={cn("relative transition-colors duration-300 after:absolute after:-inset-3 hover:text-accent", mutedClass)}
            >
              {LOCALE_LABELS[locale]}
            </Link>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
