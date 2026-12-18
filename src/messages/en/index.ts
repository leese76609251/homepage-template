/** 영어 문구 — 구조는 ko/를 따릅니다(빠진 문구나 목록 항목이 있으면 타입 오류가 납니다). 초안이므로 회사 공식 표현은 검토가 필요합니다. */
import type { Messages } from "..";
import { about } from "./about";
import { common } from "./common";
import { contact } from "./contact";
import { esg } from "./esg";
import { home } from "./home";
import { news } from "./news";
import { services } from "./services";

export const en: Messages = { ...common, home, about, services, esg, news, contact };
