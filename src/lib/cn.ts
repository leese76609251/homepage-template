/** className 조합: 빈 값(false·undefined·'')은 건너뜁니다. */
export function cn(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(" ");
}
