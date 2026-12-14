import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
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
