-- 다국어
-- 게시물: 한 게시물에 언어별 버전을 함께 씁니다. 기본 언어(한국어) 제목·본문은 posts.title·body에 그대로 두고,
--   다른 언어(영어 등)는 post_translations에 둡니다. 다른 언어 버전이 없으면 그 언어의 뉴스 목록에 나오지 않습니다.
--   분류·게시일·상단 고정·게시 상태·썸네일·조회수는 모든 언어가 함께 씁니다. 첨부파일은 언어별입니다.
-- 문의: 어느 언어 화면에서 접수됐는지 남깁니다. 값은 constants/locales.ts LOCALES (ko · en).
CREATE TABLE post_translations (
  post_id INTEGER NOT NULL REFERENCES posts (id) ON DELETE CASCADE,
  locale TEXT NOT NULL,                    -- 기본 언어(ko)는 넣지 않습니다(posts에 있음)
  title TEXT NOT NULL,
  body TEXT,                               -- Tiptap 문서 JSON 문자열. 없으면 NULL
  PRIMARY KEY (post_id, locale)
);
CREATE INDEX idx_post_translations_locale ON post_translations (locale, post_id);

ALTER TABLE post_attachments ADD COLUMN locale TEXT NOT NULL DEFAULT 'ko';  -- 이 첨부파일이 보이는 언어
ALTER TABLE inquiries ADD COLUMN locale TEXT NOT NULL DEFAULT 'ko';         -- 이전 문의는 모두 한국어
