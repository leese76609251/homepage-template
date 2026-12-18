import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/app/fonts";
import "@/app/globals.css";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { LOCALES } from "@/constants/locales";
import { SITE_NAME, SITE_URL } from "@/constants/site";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { getLocale, getMessages } from "@/lib/i18n/server";

/** 지원하는 언어만 만듭니다. 그 밖의 값(/abc 등)은 404입니다. */
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));
export const dynamicParams = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages();
  return {
    // 대표 주소·언어별 주소·공유 이미지의 상대 주소("/about")를 정식 주소로 바꿉니다.
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: t.meta.description,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 사용자 페이지 루트 레이아웃 (언어별: 한국어 /about, 영어 /en/about)
// - 관리자는 app/admin/layout.tsx가 따로 루트 레이아웃입니다. 폰트·스무스 스크롤처럼 공통인 것은 두 파일에 함께 넣습니다.
// - 헤더·푸터는 (site)/layout.tsx에 있습니다. 없는 페이지(not-found.tsx)는 그 바깥이라 헤더·푸터 없이 그려집니다.
// - 각 페이지의 <main id="main">이 '본문 바로가기' 대상입니다.
export default async function UserRootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const t = await getMessages();

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <SmoothScroll>
          <LocaleProvider locale={locale}>
            <a
              href="#main"
              className="sr-only z-60 rounded-lg bg-inverse px-4 py-3 text-label-m text-inverse focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
            >
              {t.common.skipToContent}
            </a>
            {children}
          </LocaleProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
