/**
 * 로고 — Figma 'Logo' (Mark + Wordmark, 가상 브랜드)
 *
 *   <Logo />                  밝은 배경
 *   <Logo color="inverse" />  어두운 배경·히어로 위
 *
 * 홈 링크로 렌더링합니다(href·label로 바꿀 수 있음). 실제 브랜드 적용 시 Mark·Wordmark를 SVG 로고로 교체합니다.
 */
import { LocaleLink } from "@/components/common/LocaleLink";
import { USER_ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";

interface LogoProps {
  color?: "default" | "inverse";
  /** 링크 주소 (기본: 사용자 홈) */
  href?: string;
  /** 링크 이름 (스크린 리더) */
  label?: string;
  className?: string;
}

export function Logo({ color = "default", href = USER_ROUTES.home, label = "LEESE 홈", className }: LogoProps) {
  return (
    <LocaleLink href={href} aria-label={label} className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <span aria-hidden className="size-6 rounded-tr-[14px] rounded-bl-[14px] bg-accent lg:size-7" />
      <span
        aria-hidden
        className={cn(
          "text-[22px] leading-none font-bold tracking-[0.04em] transition-colors duration-300 lg:text-[26px]",
          color === "inverse" ? "text-inverse" : "text-primary",
        )}
      >
        LEESE
      </span>
    </LocaleLink>
  );
}
