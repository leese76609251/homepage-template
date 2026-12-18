-- 예시 게시물의 영어 버전 8건 (영어 뉴스 /en/news). seeds/posts.sql 한국어 예시 중 일부를 옮긴 초안입니다.
-- 대상: 1·3·5·15·18·19·23·24번. 썸네일·분류·게시일·조회수는 한국어 글과 함께 씁니다. 본문은 23번만 있습니다.
-- migrations/0006_add_post_translations.sql 적용 후, seeds/posts.sql 다음에 넣습니다.
-- 로컬: npm run db:seed:local / 원격(배포 DB): npm run db:seed:posts:remote (한국어·영어 함께)
--   한국어 예시가 이미 있는 원격 DB에 영어만 넣을 때: npx wrangler d1 execute leese-homepage --remote --file seeds/posts.en.sql
-- 이미 있는 버전은 건너뜁니다(INSERT OR IGNORE). 해당 한국어 글이 없으면 넣지 않습니다.
INSERT OR IGNORE INTO post_translations (post_id, locale, title, body)
SELECT t.column1, t.column2, t.column3, t.column4 FROM (VALUES
  (1, 'en', '25 years together: celebrating our founding anniversary', NULL),
  (3, 'en', 'LEESE earns an A rating in a global ESG assessment', NULL),
  (5, 'en', 'Notice of headquarters relocation', NULL),
  (15, 'en', 'LEESE opens its second smart logistics center', NULL),
  (18, 'en', 'LEESE publishes its 2026 Sustainability Report', NULL),
  (19, 'en', 'Toward carbon neutrality: our Pyeongtaek site goes renewable', NULL),
  (23, 'en', 'LEESE enters the eco-friendly materials business', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"LEESE (CEO Gildong Hong) announced on December 1 that it has launched an eco-friendly materials division and is fully entering the bio-based plastics and recycled composite materials markets."}]},{"type":"paragraph","content":[{"type":"text","text":"The new business supports the company’s ESG goal of raising the share of eco-friendly business to 50% of revenue by 2030. LEESE plans to invest a total of KRW 150 billion in R&D and production facilities over the next five years."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"A strategic investment to lead the eco-friendly materials market"}]},{"type":"paragraph","content":[{"type":"text","text":"LEESE is building a recycled composite materials production line in Pyeongtaek, Gyeonggi-do, with an annual capacity of 30,000 tons, and is in supply talks with automotive and home appliance manufacturers in Korea and abroad. The company is also setting up a dedicated eco-friendly materials team within its corporate R&D center to secure core technologies."}]},{"type":"paragraph","content":[{"type":"text","text":"“Eco-friendly materials are a key solution that helps our customers reach their carbon reduction targets,” said CEO Gildong Hong. “Building on our technological competitiveness, we will lead the way in creating a sustainable industrial ecosystem.”"}]}]}'),
  (24, 'en', 'Results of the 2026 second-half supplier evaluation', NULL)
) AS t WHERE t.column1 IN (SELECT id FROM posts);
