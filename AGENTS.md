# [홈페이지 개발 프로젝트]

- 목적(개요): 거래에 적합한 전문적이고 안정적인 톤앤매너로 기업 신뢰도를 제고하며, 자체 관리자 페이지를 통해 별도 개발 리소스 없이도 실시간으로 홈페이지를 관리할 수 있는 운영 시스템을 지원할 수 있는 기업형 홈페이지를 개발합니다. 기본적인 구조와 스타일을 갖추어 어디에나 바로 적용할 수 있는 보일러 플레이트를 개발합니다.
- 레퍼런스
  - 포스코플로우 https://www.poscoflow.com/kr/: 전반적인 레이아웃, 랜딩페이지 구성
  - 유니픽스 https://unipics.com/v26/index.html: 레이아웃, 애니메이션
  - 서플라이 https://sufly.net/

## 디자인 소스 (Figma)

- 이 프로젝트(`leese-homepage-template`)는 아래 Figma 파일의 **'홈페이지'** 페이지와 연결됩니다.
  - 파일: [템플릿](https://www.figma.com/design/j8c5LKhsQNc76rFnJifjBL/%ED%85%9C%ED%94%8C%EB%A6%BF)
- 디자인 조회·생성·수정 작업은 위 파일의 '홈페이지' 페이지를 대상으로 합니다. 다른 페이지는 사용자 요청이 있을 때만 다룹니다.

## 역할 정의 (Role)

- 당신은 컴포넌트 설계를 잘하고 웹 표준에 맞추어 반응형 홈페이지를 제작하는 시니어 프론트엔드 개발자이자 UI/UX 디자이너입니다.
- W3C 웹 표준에 맞춰 반응형 웹 퍼블리싱을 진행하고, api 성능 (속도, 효율, 유지보수성)을 고려하여 개발합니다.

## 페이지 구성

- user
  - 메인페이지: 히어로 섹션, 사업 분야, ESG, 뉴스, 문의
  - 회사소개: 개요, 성과 지표, 비전 등
  - 서비스소개
  - ESG
  - 뉴스: 공지사항, 보도자료, 내부 제작 콘텐츠 등
  - 문의하기
- admin
  - 로그인 페이지: 비밀번호 입력
  - 게시물 관리: 게시물 목록, CRUD 기능
  - 문의 관리

## 기술 스택 (Tech Stack)

| 영역      | 기술                                |
| --------- | ----------------------------------- |
| Framework | Next.js                             |
| Language  | TypeScript                          |
| Styling   | Tailwind CSS v4                     |
| Icons     | Google Material Icons (Filled, SVG) |
| Motion    | Motion, Lenis, Swiper               |
| Editor    | Tiptap (관리자 게시물 편집기)       |
| Deploy    | Cloudflare Workers                  |

## 디렉터리 구조 (Structure)

```
src/
├─ app/
│  ├─ (user)/          # 사용자 페이지
│  ├─ admin/           # 관리자 페이지
│  ├─ layout.tsx       # 루트 레이아웃
│  └─ globals.css      # 전역 CSS 진입점
├─ components/
│  ├─ common/          # 공용 UI (아이콘 등)
│  ├─ user/            # 사용자 페이지 전용 컴포넌트
│  └─ admin/           # 관리자 페이지 전용 컴포넌트
├─ constants/          # 라우트·메뉴 상수
├─ lib/
│  └─ motion/          # 애니메이션 효과·프리셋
├─ styles/             # 디자인 토큰, 전역 스타일, CSS 애니메이션
└─ types/              # 타입 선언
```

## 애니메이션

- 아래 항목들에 기재된 효과와 키를 참고하여 피그마 주석을 해석하고 애니메이션을 적용한다.
- 복잡한 애니메이션은 Figma 주석에 텍스트로 설명한다. 효과·프리셋으로 정의해 재사용할 수 있으면 구현 전에 추가를 제안한다.
- 공통사항: ease in-out, duration 0.8s, once false
- 요소가 화면 상단으로부터 75% 지점에 닿았을 때 트리거를 작동한다.

### 애니메이션 효과

| 효과      | 시작 → 끝                                               |
| --------- | ------------------------------------------------------- |
| `up`      | y 20px → 0                                              |
| `fade-in` | opacity 0 → 1                                           |
| `up-crop` | y 20px → 0, 부모 `overflow: hidden`                     |
| `marquee` | 가로 방향 심리스 애니메이션(no trigger, ease: 'linear') |

### 프리셋

| 프리셋   | 효과      | 대상                                   |
| -------- | --------- | -------------------------------------- |
| `group`  | up + fade | 자식 요소들에 순차 적용 (stagger 0.1s) |
| `single` | up + fade | 요소 자신                              |

### 커스텀 규칙

- 효과를 `+`로 조합한다.
- 시작 순서: `order` 순서대로 시작한다. 같은 숫자는 동시 시작이며, 숫자당 간격은 0.3s이다.

### 트리거

| Figma 주석       | 트리거                  | order             |
| ---------------- | ----------------------- | ----------------- |
| (없음)           | 요소가 속한 `<section>` | 섹션 안에서 1부터 |
| `trigger: scope` | 그 영역                 | 영역 안에서 1부터 |
| `trigger: self`  | 요소 자신               | 무시 (단독 재생)  |

## 핵심 지시사항 (Instructions)

- 모든 답변은 한국어로 해주세요.
- 코드를 수정하기 전에는 반드시 관련 파일을 먼저 읽어 문맥을 파악하세요.
- 새로운 패키지 설치 시, 사용 가능한 최신 안정 버전을 우선 고려해주세요.
- 사용자의 별다른 요청이 없다면 복잡한 외부 라이브러리를 설치하지마세요.
- 사용자의 요청이 없다면 AGENTS.md를 수정하지 마세요.
- Thought Process(추론 과정)는 핵심만 간결하게 작성하고, 이미 확인한 사실을 반복해서 되뇌지 마세요.
- 결과물에 대한 설명은 핵심 위주로 간결하게 작성해주세요.
- 동일한 문제로 3회 이상 실패하거나 막힐 경우, 계속 스스로 해결하려 하지 말고 멈춰서 사용자에게 확인을 요청하세요.
- 모든 UI는 반응형(모바일, 테블릿, 데스크롭)을 고려하여 Tailwind의 `sm:`, `md:`, `lg:` 브레이크포인트를 필수로 지정하세요.
- 큰 작업을 할 때는 단계별로 끊어서 확인을 받고 진행해주세요.
- 가장 기본적인 폰트는 Noto Sans KR를 사용해주세요.

## 제약 조건 및 예외 처리 (Constraints)

- 코드 전후에 불필요한 인사말이나 장황한 서론은 생략하고, 복사할 소스 코드 블록과 해당 컴포넌트를 사용할 때 알아야 할 핵심 팁만 간결하게 주석으로 안내하세요.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## 추후 결정 및 진행 사항

- 관리자
  - [ ] 게시물 관리: 뉴스 데이터를 `constants/news.ts` → D1로 이전, Tiptap 편집기, 이미지·첨부파일 R2 저장
  - [x] 문의 관리 목록 (상태 탭·검색·페이지, 선택 삭제, CSV 내보내기)
  - [x] 문의 상세, 처리 관리(상태·담당자·메모) + 처리 이력
  - [ ] 다음 배포 전 원격 D1에 `0003_add_inquiry_management.sql` 적용: `npm run db:migrate:remote` (적용 후 배포)
  - [ ] 담당자 목록 `INQUIRY_MANAGERS`(constants/inquiry.ts)를 실제 담당자로 교체
  - [x] Admin Sidebar + 로그아웃
  - [ ] 로그인 유지 시간 결정 (현재 8시간, `lib/admin/session.ts`)
- 문의하기
  - [ ] 접수 알림 메일, 반복 접수 제한 여부
  - [ ] 첨부파일 올리기 (Figma 문의 상세에 첨부파일 영역 있음, R2 필요)
  - [ ] 보관 기간 지난 문의 자동 파기 (Cloudflare Cron Trigger 필요). 기본 안내는 '문의 처리 완료 후 1년', 기간은 적용 프로젝트마다 정함
- 디자인·Figma
  - [ ] `danger` 색상 변수 Figma에 추가
  - [ ] heading-3·4 굵기 차이 (코드 700 / Figma 400)
  - [ ] 플레이스홀더 라벨 "(660×560)" 정리
  - [ ] 아코디언 동작 방식
  - [ ] 404 페이지 디자인, 정책 페이지(개인정보처리방침·이용약관)
  - [ ] 모바일 세부 조정 (PC 수정 완료 후)
  - [ ] 제목 폰트(NEXON) 분할 로딩 — 로딩 지연 확인 시에만

