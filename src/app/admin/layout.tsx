import type { Metadata } from "next";

// 관리자 영역 공통 설정: 검색엔진 노출 차단
export const metadata: Metadata = {
  title: {
    default: "관리자",
    template: "%s | LEESE 관리자",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
