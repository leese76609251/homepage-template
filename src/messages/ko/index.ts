/**
 * 한국어 문구 — 다른 언어 파일의 기준입니다. 페이지별로 파일을 나눴습니다.
 *
 *   common.ts    메뉴·헤더·푸터·하단 문의 배너 등 여러 페이지에서 쓰는 문구
 *   home.ts · about.ts · services.ts · esg.ts · news.ts · contact.ts    각 페이지 본문
 *
 * - 여기에 문구나 목록 항목을 추가하면 en/의 같은 파일에도 넣어야 타입 검사를 통과합니다.
 * - 제목의 '\n'은 줄바꿈입니다. 이미지·링크·아이콘은 문구가 아니라 각 컴포넌트와 constants에 있습니다.
 * - 회사 정보는 constants/company.ts, 뉴스 글은 관리자 페이지에서 관리합니다.
 */
import { about } from "./about";
import { common } from "./common";
import { contact } from "./contact";
import { esg } from "./esg";
import { home } from "./home";
import { news } from "./news";
import { services } from "./services";

export const ko = { ...common, home, about, services, esg, news, contact } as const;
