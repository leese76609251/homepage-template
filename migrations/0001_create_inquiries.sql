-- 문의하기 접수 내용 (사용자 /contact → 관리자 문의 관리)
-- 컬럼을 바꿀 때는 이 파일을 고치지 말고 0002_… 파일을 새로 추가합니다.
CREATE TABLE inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL,                  -- constants/inquiry.ts INQUIRY_TYPES id
  company TEXT,                        -- 선택 항목
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',  -- 처리 상태 (관리자 문의 관리에서 사용)
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))  -- UTC ISO 8601
);

CREATE INDEX idx_inquiries_created_at ON inquiries (created_at DESC);
