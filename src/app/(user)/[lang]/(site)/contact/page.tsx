import type { Metadata } from "next";
import { InquirySection } from "@/components/user/contact/InquirySection";
import { SubVisual } from "@/components/user/SubVisual";
import { USER_ROUTES } from "@/constants/routes";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages();
  return pageMetadata({ path: USER_ROUTES.contact, title: t.nav.contact, description: t.contact.description });
}

// 문의하기 — Figma '문의하기' 프레임 (Sub Visual → Inquiry). Contact Banner는 없습니다.
// 이미지 출처: public/images/contact/ (Unsplash License, 무료·상업적 사용 가능, 출처 표기 불필요)
//   sub-visual.jpg https://unsplash.com/photos/uxxGF7g754U (Dhony Koswara)
export default async function ContactPage() {
  const { nav, contact: t } = await getMessages();
  return (
    <main id="main">
      <SubVisual
        title={nav.contact}
        description={t.description}
        image="/images/contact/sub-visual.webp"
      />
      <InquirySection />
    </main>
  );
}
