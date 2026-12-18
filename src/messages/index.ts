/** 언어별 문구 모음. 화면에서는 lib/i18n/server의 getMessages()를 씁니다. "use client" 파일에서 불러오면 모든 문구가 브라우저로 내려가니 피합니다. */
import type { Locale } from "@/constants/locales";
import { en } from "./en";
import { ko } from "./ko";

/** 한국어 문구의 구조(항목 이름·목록 개수)는 그대로 두고 글자만 자유롭게 바꿀 수 있는 타입 */
type Translated<T> = T extends string ? string : { readonly [K in keyof T]: Translated<T[K]> };

export type Messages = Translated<typeof ko>;

export const MESSAGES: Record<Locale, Messages> = { ko, en };
