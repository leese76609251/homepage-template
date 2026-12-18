/**
 * CTA 버튼 — Figma 'Button' 컴포넌트(Style × Size)와 1:1 대응
 *
 *   <Button href={USER_ROUTES.about}>회사 소개</Button>                       Primary·Large, 링크
 *   <Button variant="outline" size="medium" icon="add">더보기</Button>        <button>
 *   <Button variant="accent" icon={null} type="submit">보내기</Button>        아이콘 없음
 *   <Button size="medium" mobileSize="small">더보기</Button>                  모바일 small → md부터 medium
 *   <Button href="/files/a.pdf" download icon="file_download">다운로드</Button> 파일 다운로드(<a download>)
 *
 * variant: primary(밝은 배경 기본) · accent(강조) · outline(밝은 배경 보조) · outline-inverse(어두운 배경)
 * size: large 60px · medium 48px.
 * mobileSize="small": md 미만에서 Figma Size=small(37px)로 줄입니다. outline 계열은 테두리·좌우 여백 없이 글자와 아이콘만 남습니다.
 *   보이는 크기는 그대로 두고 누르는 영역만 위아래 4px씩 넓혀 45px입니다(::after).
 * href가 있으면 LocaleLink(download가 있으면 <a download>), 없으면 <button>으로 렌더링합니다.
 */
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "@/components/common/Icon";
import { LocaleLink } from "@/components/common/LocaleLink";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "accent" | "outline" | "outline-inverse";
export type ButtonSize = "large" | "medium";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "bg-inverse text-inverse hover:bg-gray-800",
  accent: "bg-accent text-inverse hover:bg-accent-hover",
  outline: "border border-strong text-primary hover:bg-inverse hover:text-inverse",
  "outline-inverse": "border border-inverse-strong text-inverse hover:bg-white hover:text-primary",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  large: "h-15 px-8 text-label-l",
  medium: "h-12 px-6 text-label-m",
};

const MOBILE_SMALL_CLASS =
  "relative max-md:h-auto max-md:py-2 max-md:text-label-s max-md:after:absolute max-md:after:inset-x-0 max-md:after:-inset-y-1";

/** mobileSize="small"일 때 스타일별로 달라지는 부분. outline 계열은 배경이 없어 hover 때 글자색만 바뀝니다. */
const MOBILE_SMALL_VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "max-md:px-4",
  accent: "max-md:px-4",
  outline: "max-md:border-0 max-md:px-0 max-md:hover:bg-transparent max-md:hover:text-secondary",
  "outline-inverse":
    "max-md:border-0 max-md:px-0 max-md:hover:bg-transparent max-md:hover:text-inverse-secondary",
};

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** md 미만에서 쓸 크기. 지정하지 않으면 모든 화면에서 size 그대로입니다. */
  mobileSize?: "small";
  /** 오른쪽 아이콘. null이면 표시하지 않습니다. */
  icon?: IconName | null;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  /** 파일 다운로드 링크. 문자열이면 저장될 파일 이름입니다. */
  download?: boolean | string;
};
type ButtonAsButton = ButtonBaseProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button({
  variant = "primary",
  size = "large",
  mobileSize,
  icon = "arrow_forward",
  className,
  children,
  href,
  ...buttonProps
}: ButtonProps) {
  const classes = cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full whitespace-nowrap transition-colors duration-300",
    SIZE_CLASS[size],
    VARIANT_CLASS[variant],
    mobileSize && MOBILE_SMALL_CLASS,
    mobileSize && MOBILE_SMALL_VARIANT_CLASS[variant],
    className,
  );
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} className={mobileSize ? "size-4.5 md:size-5" : "size-5"} />}
    </>
  );

  if (href !== undefined) {
    if ("download" in buttonProps && buttonProps.download) {
      return (
        <a href={href} download={buttonProps.download} className={classes}>
          {content}
        </a>
      );
    }
    return (
      <LocaleLink href={href} className={classes}>
        {content}
      </LocaleLink>
    );
  }

  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
