import type { Metadata } from "next";
import { InquirySection } from "@/components/user/contact/InquirySection";
import { SubVisual } from "@/components/user/SubVisual";

export const metadata: Metadata = { title: "문의하기" };

// 문의하기 — Figma '문의하기' 프레임 (Sub Visual → Inquiry). Contact Banner는 없습니다.
// 이미지 출처: public/images/contact/ (Unsplash License, 무료·상업적 사용 가능, 출처 표기 불필요)
//   sub-visual.jpg https://unsplash.com/photos/uxxGF7g754U (Dhony Koswara)
export default function ContactPage() {
  return (
    <main id="main">
      <SubVisual
        title="문의하기"
        description="궁금하신 사항을 남겨 주시면 담당자가 빠르게 답변드리겠습니다."
        image="/images/contact/sub-visual.webp"
      />
      <InquirySection />
    </main>
  );
}
