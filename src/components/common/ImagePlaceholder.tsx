/**
 * 이미지 자리 표시 — Figma 'Image Placeholder'
 * 실제 이미지가 준비되면 next/image로 교체합니다. label에는 권장 크기·용도를 적습니다(화면에 회색 글씨로 표시).
 *
 *   <ImagePlaceholder label="회사 대표 이미지 (1440×640)" className="aspect-[9/4] rounded-2xl" />
 */
import { cn } from "@/lib/cn";

export interface ImagePlaceholderProps {
  label?: string;
  theme?: "light" | "dark";
  className?: string;
}

export function ImagePlaceholder({ label, theme = "light", className }: ImagePlaceholderProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex items-center justify-center",
        theme === "dark" ? "bg-inverse-subtle" : "bg-muted",
        className,
      )}
    >
      {label && <span className="text-caption text-tertiary">{label}</span>}
    </div>
  );
}
