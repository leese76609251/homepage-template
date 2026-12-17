-- R2 파일 정리 대기열. 게시물에 연결되지 않은 파일의 키를 모아 두고, 하루가 지나면 R2에서 지웁니다(lib/admin/media.ts).
--   올린 직후 추가 → 게시물을 저장하면 목록에서 빠짐 / 게시물에서 빼면 다시 추가
CREATE TABLE media_cleanup (
  key TEXT PRIMARY KEY,                    -- R2 객체 키 (예: posts/images/2026/12/….jpg)
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX idx_media_cleanup_created ON media_cleanup (created_at);
