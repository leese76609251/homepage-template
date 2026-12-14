// Google Material Icons SVG를 React 컴포넌트로 가져올 때의 타입 (next.config.ts의 SVGR 설정과 짝)
declare module "@material-design-icons/svg/*.svg" {
  import type { FC, SVGProps } from "react";
  const Icon: FC<SVGProps<SVGSVGElement>>;
  export default Icon;
}
