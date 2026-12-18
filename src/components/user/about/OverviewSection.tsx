/**
 * 회사소개 > Overview — 섹션 제목(페이지 h1) + 대표 인사말 + 전체 폭 대표 이미지
 * 인사말은 messages의 about.overview, 서명은 constants/company.ts의 ceo를 수정합니다.
 * 대표 이미지는 public/images/about/overview.webp를 교체합니다. 스크롤에 따라 위아래로 움직이므로 3:2 비율, 가로 2200px 정도를 권장합니다.
 */
import Image from "next/image";
import { SectionTitle } from "@/components/user/SectionTitle";
import { COMPANY } from "@/constants/company";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { MotionScope, Parallax, Reveal, RevealItem } from "@/lib/motion";

export async function OverviewSection() {
  const { overview: t } = (await getMessages()).about;
  const company = COMPANY[await getLocale()];

  return (
    <>
      <MotionScope
        aria-labelledby="overview-title"
        className="grid-layout items-start gap-y-10 px-gutter pt-16 pb-section md:pt-30 lg:pt-45.5"
      >
        <Reveal preset="group" order={1} className="col-span-full lg:col-span-5">
          <SectionTitle
            staggered
            as="h1"
            id="overview-title"
            eyebrow="OVERVIEW"
            title={t.title}
          />
        </Reveal>

        <Reveal
          preset="group"
          order={2}
          className="col-span-full flex flex-col gap-6 md:gap-8 lg:col-span-6 lg:col-start-7 lg:pt-40"
        >
          {t.message.map((paragraph) => (
            <RevealItem as="p" key={paragraph} className="text-body-l text-secondary">
              {paragraph}
            </RevealItem>
          ))}
          <RevealItem as="p" className="flex items-center gap-6">
            <span className="text-caption text-tertiary">{t.ceoTitle}</span>
            {/* 넓은 자간은 한글 이름에만 줍니다. */}
            <strong className="text-title-1 text-primary [&:lang(ko)]:tracking-[0.3em]">{company.ceo}</strong>
          </RevealItem>
        </Reveal>
      </MotionScope>

      {/* 전체 폭 이미지 (모바일 3:4, PC 1920×860) */}
      <div className="relative aspect-3/4 overflow-hidden md:aspect-1920/860">
        <Parallax placement="inline">
          {/* 세로로 길게 깔리므로 좁은 화면에서는 화면 폭보다 큰 이미지가 필요합니다. */}
          <Image
            src="/images/about/overview.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 125vw, (min-width: 768px) 150vw, 360vw"
            className="object-cover"
          />
        </Parallax>
      </div>
    </>
  );
}
