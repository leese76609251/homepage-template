/**
 * 상태 배지 — Figma 'Status Badge' (Tone: Accent · Subtle · Neutral)
 *
 *   <StatusBadge tone="accent">미확인</StatusBadge>
 *   <StatusBadge {...getInquiryStatus(row.status)} />   tone·label을 그대로 넘겨도 됩니다
 *
 * accent = 주의(미확인) · subtle = 게시·처리중 · neutral = 임시저장·답변완료
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type StatusTone = "accent" | "subtle" | "neutral";

const TONE_CLASS: Record<StatusTone, string> = {
  accent: "bg-accent text-inverse",
  subtle: "bg-accent-subtle text-accent",
  neutral: "bg-muted text-secondary",
};

export function StatusBadge({ tone, label, children }: { tone: StatusTone; label?: string; children?: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-label-s whitespace-nowrap", TONE_CLASS[tone])}>
      {children ?? label}
    </span>
  );
}
