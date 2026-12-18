import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { DEFAULT_LOCALE, LOCALES, UNLOCALIZED_PATHS } from "./src/constants/locales";

// 언어를 붙이지 않는 주소: 이미 언어가 있는 주소, 관리자·API·파일, 점(.)이 있는 주소(favicon.ico 등)
const SKIP = `(?:${[...LOCALES, ...UNLOCALIZED_PATHS].join("|")})(?:/|$)|.*\\.`;

const nextConfig: NextConfig = {
  // 한국어는 주소에 언어를 쓰지 않습니다: /about → 화면은 app/(user)/[lang]의 /ko/about, 주소창은 /about 그대로
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: `/${DEFAULT_LOCALE}` },
        { source: `/:path((?!${SKIP}).*)`, destination: `/${DEFAULT_LOCALE}/:path` },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // 같은 화면이 두 주소로 열리지 않게 /ko/about은 /about으로 보냅니다.
  async redirects() {
    return [
      { source: `/${DEFAULT_LOCALE}`, destination: "/", permanent: true },
      { source: `/${DEFAULT_LOCALE}/:path+`, destination: "/:path+", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      // Google Material Icons SVG → React 컴포넌트 (SVGR)
      // 아이콘 패키지의 SVG에만 적용합니다. 그 밖의 SVG는 기본 동작(이미지 URL)을 유지합니다.
      "*.svg": {
        condition: { path: /@material-design-icons[\\/]svg[\\/]/ },
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              svgo: false, // 원본이 이미 최소화되어 있고, viewBox가 지워지지 않도록 끕니다.
              dimensions: false, // width/height 제거 → 크기는 className(size-6 등)으로 지정
              svgProps: { fill: "currentColor" }, // 글자색(text-*)을 그대로 따릅니다.
            },
          },
        ],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;

// `next dev`에서 Cloudflare 바인딩(getCloudflareContext)을 사용할 수 있게 합니다.
initOpenNextCloudflareForDev();
