-- 문의 처리 관리 (관리자 문의 상세): 담당자·관리자 메모 + 처리 이력
ALTER TABLE inquiries ADD COLUMN manager TEXT;  -- 담당자 이름 (constants/inquiry.ts INQUIRY_MANAGERS), 미지정이면 NULL
ALTER TABLE inquiries ADD COLUMN memo TEXT;     -- 내부 공유용 메모 (고객에게 노출하지 않음)

-- 처리 이력: 상태·담당자·메모를 저장할 때 자동 기록. '문의 접수'는 inquiries.created_at으로 보여 줍니다.
CREATE TABLE inquiry_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  inquiry_id INTEGER NOT NULL REFERENCES inquiries (id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX idx_inquiry_events_inquiry ON inquiry_events (inquiry_id, created_at DESC);
