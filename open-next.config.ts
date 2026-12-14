// Cloudflare Workers용 OpenNext 설정
// R2 증분 캐시가 필요하면 아래 주석을 해제하고 wrangler.jsonc에 R2 버킷 바인딩을 추가합니다.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
// import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default defineCloudflareConfig({
  // incrementalCache: r2IncrementalCache,
});
