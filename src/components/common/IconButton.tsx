/**
 * 아이콘 버튼 — Figma 'Icon Button' (36px, 테두리, 아이콘 20px). 수정·삭제·닫기 등.
 *
 *   <IconButton icon="edit" label="수정" href="/admin/posts/3" />     링크
 *   <IconButton icon="delete" label="삭제" onClick={…} />             버튼
 *
 * - label은 필수입니다(aria-label·툴팁). 화면에는 아이콘만 보입니다.
 */
import type { ButtonHTMLAttributes } from "react";
import { Icon, type IconName } from "@/components/common/Icon";
import { LocaleLink } from "@/components/common/LocaleLink";
import { cn } from "@/lib/cn";

type IconButtonBase = { icon: IconName; label: string; className?: string };
export type IconButtonProps =
  | (IconButtonBase & { href: string })
  | (IconButtonBase & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">);

export function IconButton({ icon, label, className, href, ...buttonProps }: IconButtonProps) {
  const classes = cn(
    "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-default bg-default text-primary transition-colors duration-300 hover:border-strong disabled:pointer-events-none disabled:opacity-40",
    className,
  );
  const content = <Icon name={icon} className="size-5" />;

  if (href !== undefined) {
    return (
      <LocaleLink href={href} aria-label={label} title={label} className={classes}>
        {content}
      </LocaleLink>
    );
  }
  return (
    <button type="button" aria-label={label} title={label} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
