import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/constants/site";

/**
 * /robots.txt — 검색엔진에 수집하지 않을 주소와 사이트맵 위치를 알려 줍니다.
 * 관리자(/admin)·API(/api)는 수집하지 않습니다. 관리자 페이지에는 noindex도 따로 있습니다(app/admin/layout.tsx).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
