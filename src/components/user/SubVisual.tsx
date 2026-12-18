/**
 * 서브페이지 상단 비주얼 — Figma 'Sub Visual' (회사소개·서비스소개·ESG·뉴스·문의하기 공통)
 *
 *   <SubVisual title="회사소개" description="산업의 내일을 함께 만드는 …" image="/images/about/sub-visual.webp" />
 *
 * - 페이지의 h1을 겸합니다. 이 컴포넌트를 쓰는 페이지에는 별도 h1을 두지 않습니다.
 * - Header(투명·어두운 테마)가 위에 겹치므로 상단 여백(pt-header)을 포함합니다.
 * - 높이: 모바일은 화면 높이의 70%(Figma 주석 'height: 70vh', 주소창이 보일 때 기준인 svh), 태블릿 480px, PC 560px입니다.
 * - image가 없으면 Figma 자리 표시와 같은 어두운 배경(bg-inverse-subtle)만 보입니다.
 * - 배경 이미지는 스크롤할 때 글자보다 느리게 움직입니다(Figma 주석 'preset: parallax'). 속도는 lib/motion/config.ts의 MOTION_PARALLAX_AMOUNT.
 * - 브레드크럼은 HOME / {title}입니다. 중간 단계가 필요하면 breadcrumb로 넘깁니다.
 */
import Image from "next/image";
import { LocaleLink } from "@/components/common/LocaleLink";
import { USER_ROUTES } from "@/constants/routes";
import { getMessages } from "@/lib/i18n/server";
import { Parallax } from "@/lib/motion";

export interface SubVisualProps {
  title: string;
  description?: string;
  /** 배경 이미지 경로 (권장 1920×560 이상) */
  image?: string;
  /** HOME과 현재 페이지 사이의 단계 (예: [{ label: "뉴스", href: "/news" }]) */
  breadcrumb?: readonly { label: string; href: string }[];
}

export async function SubVisual({ title, description, image, breadcrumb = [] }: SubVisualProps) {
  const { common } = await getMessages();
  return (
    <div className="relative isolate flex min-h-[70svh] flex-col justify-end overflow-hidden bg-inverse-subtle px-gutter pt-header pb-16 md:min-h-[480px] md:pb-20 lg:h-[560px] lg:pb-24">
      {image && (
        <Parallax className="-z-20">
          <Image src={image} alt="" fill preload sizes="100vw" className="object-cover" />
        </Parallax>
      )}
      {/* Dim: 위 80% → 아래 10% 블랙 (Header·글자 대비 확보) */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-gray-950/80 to-gray-950/10" />

      <div className="flex flex-col items-start gap-4 md:gap-6">
        <nav aria-label={common.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-2 text-caption text-inverse-secondary">
            <li>
              <LocaleLink href={USER_ROUTES.home} className="transition-colors hover:text-inverse">
                HOME
              </LocaleLink>
            </li>
            {breadcrumb.map((item) => (
              <li key={item.href} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                <LocaleLink href={item.href} className="transition-colors hover:text-inverse">
                  {item.label}
                </LocaleLink>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span aria-hidden>/</span>
              <span aria-current="page">{title}</span>
            </li>
          </ol>
        </nav>
        <h1 className="text-heading-3 text-inverse md:text-heading-2 lg:text-heading-1">{title}</h1>
        {description && <p className="text-body-l text-inverse-secondary">{description}</p>}
      </div>
    </div>
  );
}
