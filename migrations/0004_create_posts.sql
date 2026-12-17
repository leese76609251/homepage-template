-- 게시물 (사용자 뉴스 메뉴 ↔ 관리자 게시물 관리)
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,                  -- constants/news.ts NEWS_CATEGORIES id (notice·press·story)
  title TEXT NOT NULL,
  body TEXT,                               -- Tiptap 문서 JSON 문자열. 없으면 NULL
  thumbnail TEXT,                          -- 썸네일 이미지 주소 (목록 카드·상세 대표 이미지·OG 이미지)
  status TEXT NOT NULL DEFAULT 'draft',    -- published(게시) · draft(임시저장, 홈페이지 비노출)
  pinned INTEGER NOT NULL DEFAULT 0,       -- 1이면 뉴스 목록 상단 고정
  published_at TEXT NOT NULL,              -- 게시일 YYYY-MM-DD (화면 표시·정렬 기준)
  views INTEGER NOT NULL DEFAULT 0,        -- 누적 조회수
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX idx_posts_list ON posts (status, pinned DESC, published_at DESC, id DESC);

-- 첨부파일 (공개 상세 하단 다운로드 목록)
CREATE TABLE post_attachments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL REFERENCES posts (id) ON DELETE CASCADE,
  name TEXT NOT NULL,                      -- 화면 표시·내려받기 파일 이름
  url TEXT NOT NULL,
  size INTEGER NOT NULL,                   -- 바이트
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX idx_post_attachments_post ON post_attachments (post_id, sort_order);

-- 날짜별 조회수 (관리자 '이번 달 조회수'). day는 한국 날짜 YYYY-MM-DD
CREATE TABLE post_views_daily (
  post_id INTEGER NOT NULL REFERENCES posts (id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (post_id, day)
);
CREATE INDEX idx_post_views_daily_day ON post_views_daily (day);
