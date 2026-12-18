-- 한국어 예시 게시물 24건 (기존 constants/news.ts 더미 데이터). 영어 예시는 seeds/posts.en.sql. 썸네일은 public/images/news/{id}.webp
-- 썸네일 출처(Unsplash License, https://unsplash.com/photos/{ID}): 1=jPLvaZ06uy0, 2=GWe0dlVD9e0, 3=i_mY2Y62vh0, 4=vIluu0IH6Ps, 5=m0B-uK0GNAM, 6=SF9R1xOQx6g, 7=lgkareDEqKg, 8=K_SJaJqwvG8, 9=-IaTiYqRTL8, 10=tX-A7eBc45Q, 11=dEe2r9CmoAo, 12=lGrYPbLF4p4, 13=hHDGv1W5IBc, 14=lWWWz8YOz_A, 15=xoSw4kQMgbk, 16=tRvuRPE8cr4, 17=wnpf3Q5pkXA, 18=ykgLX_CwtDw, 19=NEIfsHMjHSQ, 20=WUJmdr8pNwk, 21=MyfJWbVzeWM, 22=28b8xlTT5t4, 23=x8ZStukS2PM, 24=gdCwuKCuJWY
-- 로컬: npm run db:seed:local / 원격(배포 DB): npm run db:seed:posts:remote
-- 이미 있는 id는 건너뜁니다(INSERT OR IGNORE). 다시 넣으려면 해당 게시물을 먼저 지웁니다.
INSERT OR IGNORE INTO posts (id, category, title, body, thumbnail, status, pinned, published_at, views, created_at, updated_at) VALUES
  (1, 'story', '창립 기념일, 함께 걸어온 25년', NULL, '/images/news/1.webp', 'published', 0, '2026-02-16', 803, '2026-02-16T00:00:00.000Z', '2026-02-16T00:00:00.000Z'),
  (2, 'notice', '제25기 정기 주주총회 소집 공고', NULL, '/images/news/2.webp', 'published', 0, '2026-03-06', 488, '2026-03-06T00:00:00.000Z', '2026-03-06T00:00:00.000Z'),
  (3, 'press', 'LEESE, 글로벌 ESG 평가 A등급 획득', NULL, '/images/news/3.webp', 'published', 0, '2026-03-20', 1189, '2026-03-20T00:00:00.000Z', '2026-03-20T00:00:00.000Z'),
  (4, 'story', '사내 동호회가 만드는 즐거운 일터', NULL, '/images/news/4.webp', 'published', 0, '2026-04-03', 512, '2026-04-03T00:00:00.000Z', '2026-04-03T00:00:00.000Z'),
  (5, 'notice', '본사 사옥 이전 안내', NULL, '/images/news/5.webp', 'published', 0, '2026-04-17', 776, '2026-04-17T00:00:00.000Z', '2026-04-17T00:00:00.000Z'),
  (6, 'press', 'LEESE, 1분기 매출 역대 최대 실적 달성', NULL, '/images/news/6.webp', 'published', 0, '2026-04-30', 1356, '2026-04-30T00:00:00.000Z', '2026-04-30T00:00:00.000Z'),
  (7, 'story', '연구소 탐방: 재활용 복합 소재 개발 현장', NULL, '/images/news/7.webp', 'published', 0, '2026-05-15', 698, '2026-05-15T00:00:00.000Z', '2026-05-15T00:00:00.000Z'),
  (8, 'notice', '협력사 안전보건 교육 일정 안내', NULL, '/images/news/8.webp', 'published', 0, '2026-05-29', 421, '2026-05-29T00:00:00.000Z', '2026-05-29T00:00:00.000Z'),
  (9, 'press', 'LEESE, 해상풍력 발전 단지 기자재 공급 계약 체결', NULL, '/images/news/9.webp', 'published', 0, '2026-06-12', 934, '2026-06-12T00:00:00.000Z', '2026-06-12T00:00:00.000Z'),
  (10, 'story', '임직원 봉사단, 하천 정화 활동 진행', NULL, '/images/news/10.webp', 'published', 0, '2026-06-25', 582, '2026-06-25T00:00:00.000Z', '2026-06-25T00:00:00.000Z'),
  (11, 'notice', '협력사 전자계약 시스템 도입 안내', NULL, '/images/news/11.webp', 'published', 0, '2026-07-10', 367, '2026-07-10T00:00:00.000Z', '2026-07-10T00:00:00.000Z'),
  (12, 'press', 'LEESE, 이차전지 소재 기업과 전략적 업무협약 체결', NULL, '/images/news/12.webp', 'published', 0, '2026-07-22', 879, '2026-07-22T00:00:00.000Z', '2026-07-22T00:00:00.000Z'),
  (13, 'story', '엔지니어링팀이 만든 공정 자동화 솔루션', NULL, '/images/news/13.webp', 'published', 0, '2026-08-03', 643, '2026-08-03T00:00:00.000Z', '2026-08-03T00:00:00.000Z'),
  (14, 'notice', '2026년 하반기 신입·경력 공개 채용 안내', NULL, '/images/news/14.webp', 'published', 0, '2026-08-14', 2045, '2026-08-14T00:00:00.000Z', '2026-08-14T00:00:00.000Z'),
  (15, 'press', 'LEESE, 스마트 물류센터 2호점 개소', NULL, '/images/news/15.webp', 'published', 0, '2026-08-27', 1214, '2026-08-27T00:00:00.000Z', '2026-08-27T00:00:00.000Z'),
  (16, 'story', '신입사원이 말하는 LEESE의 일하는 방식', NULL, '/images/news/16.webp', 'published', 0, '2026-09-05', 1107, '2026-09-05T00:00:00.000Z', '2026-09-05T00:00:00.000Z'),
  (17, 'notice', '추석 연휴 고객센터 운영 안내', NULL, '/images/news/17.webp', 'published', 0, '2026-09-20', 398, '2026-09-20T00:00:00.000Z', '2026-09-20T00:00:00.000Z'),
  (18, 'press', 'LEESE, 2026 지속가능경영보고서 발간', NULL, '/images/news/18.webp', 'published', 0, '2026-09-30', 986, '2026-09-30T00:00:00.000Z', '2026-09-30T00:00:00.000Z'),
  (19, 'story', '탄소 중립을 향한 첫걸음, 평택 사업장 재생에너지 전환기', NULL, '/images/news/19.webp', 'published', 0, '2026-10-18', 721, '2026-10-18T00:00:00.000Z', '2026-10-18T00:00:00.000Z'),
  (20, 'notice', '개인정보처리방침 개정 안내 (2026.11.01 시행)', NULL, '/images/news/20.webp', 'published', 0, '2026-10-25', 455, '2026-10-25T00:00:00.000Z', '2026-10-25T00:00:00.000Z'),
  (21, 'press', 'LEESE, 동남아 태양광 발전 EPC 프로젝트 수주', NULL, '/images/news/21.webp', 'published', 0, '2026-11-12', 1032, '2026-11-12T00:00:00.000Z', '2026-11-12T00:00:00.000Z'),
  (22, 'story', '현장에서 만난 사람들: 스마트 물류센터 운영팀 이야기', NULL, '/images/news/22.webp', 'published', 0, '2026-11-24', 864, '2026-11-24T00:00:00.000Z', '2026-11-24T00:00:00.000Z'),
  (23, 'press', 'LEESE, 친환경 소재 신사업 진출로 지속가능 경영 가속화', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"LEESE(대표이사 홍길동)가 친환경 소재 사업부를 신설하고 바이오 기반 플라스틱과 재활용 복합 소재 분야에 본격 진출한다고 1일 밝혔다."}]},{"type":"paragraph","content":[{"type":"text","text":"이번 신사업은 2030년까지 친환경 사업 매출 비중을 50%로 확대한다는 회사의 ESG 목표에 따른 것으로, LEESE는 향후 5년간 총 1,500억 원을 연구개발과 생산 설비에 투자할 계획이다."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"친환경 소재 시장 선점을 위한 전략적 투자"}]},{"type":"paragraph","content":[{"type":"text","text":"LEESE는 경기도 평택에 연간 3만 톤 규모의 재활용 복합 소재 생산 라인을 구축하고, 국내외 완성차·가전 기업과 공급 협의를 진행하고 있다. 또한 기업부설연구소 내 친환경 소재 전담 조직을 신설해 원천 기술 확보에 나선다."}]},{"type":"paragraph","content":[{"type":"text","text":"홍길동 대표이사는 “친환경 소재는 고객사의 탄소 감축 목표 달성을 돕는 핵심 솔루션”이라며 “기술 경쟁력을 바탕으로 지속 가능한 산업 생태계를 만드는 데 앞장서겠다”고 말했다."}]}]}', '/images/news/23.webp', 'published', 0, '2026-12-01', 1248, '2026-12-01T00:00:00.000Z', '2026-12-01T00:00:00.000Z'),
  (24, 'notice', '2026년 하반기 협력사 정기 평가 결과 안내', NULL, '/images/news/24.webp', 'published', 0, '2026-12-08', 312, '2026-12-08T00:00:00.000Z', '2026-12-08T00:00:00.000Z');

INSERT OR IGNORE INTO post_attachments (id, post_id, name, url, size, sort_order) VALUES
  (1, 23, 'LEESE_보도자료_20261201.pdf', '/files/news/leese-press-20261201.pdf', 34215, 0);
