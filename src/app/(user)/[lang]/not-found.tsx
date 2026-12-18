import { Button } from "@/components/common/Button";
import { USER_ROUTES } from "@/constants/routes";
import { getMessages } from "@/lib/i18n/server";

// 없는 페이지(404) — Figma '404' · '404 - 모바일'
// - 없는 주소([...rest]/page.tsx)와 notFound()를 부른 페이지(없는 뉴스 글 등)에서 보입니다. 문구는 주소의 언어를 따릅니다.
// - 헤더·푸터 없이 화면 전체에 그립니다((site) 레이아웃 바깥). 검색엔진에는 Next.js가 noindex를 넣고 404 상태로 응답합니다.
export default async function NotFound() {
  const { notFound: t } = await getMessages();
  return (
    <main id="main">
      <section className="flex min-h-svh flex-col items-center justify-center bg-inverse-subtle px-gutter py-16 text-center md:py-20">
        <div className="flex flex-col items-center gap-8 md:gap-10">
          <div className="flex flex-col items-center gap-4">
            <p className="text-display-1 text-accent">404</p>
            <h1 className="text-heading-3 text-inverse">{t.title}</h1>
            <p className="text-body-m whitespace-pre-line text-inverse-secondary">{t.description}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            <Button href={USER_ROUTES.home} variant="accent" mobileSize="small">
              {t.home}
            </Button>
            <Button href={USER_ROUTES.contact} variant="outline-inverse" mobileSize="small">
              {t.contact}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
