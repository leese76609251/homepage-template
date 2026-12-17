/**
 * CTA 버튼 — Figma 'Button' 컴포넌트(Style × Size)와 1:1 대응
 *
 *   <Button href={USER_ROUTES.about}>회사 소개</Button>                       Primary·Large, 링크
 *   <Button variant="outline" size="medium" icon="add">더보기</Button>        <button>
 *   <Button variant="accent" icon={null} type="submit">보내기</Button>        아이콘 없음
 *   <Button href="/files/a.pdf" download icon="file_download">다운로드</Button> 파일 다운로드(<a download>)
 *
 * variant: primary(밝은 배경 기본) · accent(강조) · outline(밝은 배경 보조) · outline-inverse(어두운 배경)
 * size: large 60px · medium 48px. href가 있으면 next/link(download가 있으면 <a download>), 없으면 <button>으로 렌더링합니다.
 */
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "@/components/common/Icon";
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

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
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
    className,
  );
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} className="size-5" />}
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
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
