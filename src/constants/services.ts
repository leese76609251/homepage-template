/**
 * 서비스소개 사업 분야 — Figma '서비스소개 - 분야 탭'
 *
 *   const fields = getServiceFields(t.services.fields);     구조(이 파일) + 문구(messages/{언어}/services.ts)
 *
 * - 4개 분야는 같은 구조(Overview · Stats · Strengths · Capabilities)를 쓰고 데이터만 다릅니다.
 * - 배열 순서가 탭 순서이며, 첫 항목이 기본 선택입니다.
 * - id는 주소의 ?field= 값으로 쓰입니다(예: /services?field=energy). 바꾸면 기존 링크가 첫 분야로 열립니다.
 * - strengths·capabilities는 문구 파일의 items와 순서대로 짝을 이룹니다.
 * - 예시 사진입니다. 같은 경로의 파일을 바꾸거나 image를 수정합니다. image가 없으면 imageLabel 자리 표시가 보입니다.
 * - 이미지: public/images/services/{분야 id}/ (Unsplash License, 무료·상업적 사용 가능, 출처 표기 불필요) — https://unsplash.com/photos/{ID}
 *   material: overview=lLk1IjQLoH4, strength-1=cyhgWD1i_fA, strength-2=UKs_rzIYE6M, strength-3=rgKX4o2xSqI, capability-1=sz65ZL07_kU, capability-2=37mW7MvAOvU, capability-3=WDCE0T4khsE
 *   energy: overview=QQRumEY3PrM, strength-1=wmaP3Tl80ww, strength-2=VuR4oHZ3ucc, strength-3=mm8XW5K9Q74, capability-1=MXzs0BSSPHc, capability-2=gm8k5MPO8L8, capability-3=0tVDz5Tc-SU
 *   logistics: overview=h2rWePLKxvs, strength-1=8gr6bObQLOI, strength-2=lZZ_yiDelrA, strength-3=VnMbc9Szs-E, capability-1=OtbeW0R6RFo, capability-2=0A7YwYhZhWw, capability-3=3B5Hf9_PLpU
 *   engineering: overview=1uvJa08dNfQ, strength-1=hhXTjR9RrqY, strength-2=hoivM01c-vg, strength-3=UWU_i03dNq4, capability-1=8zAWwaJMDPw, capability-2=Un-6cY9lYpA, capability-3=L-RSVfhluGw
 */
import type { IconName } from "@/components/common/Icon";
import type { Stat } from "@/components/user/StatItem";
import type { Messages } from "@/messages";

type ServiceFieldsText = Messages["services"]["fields"];

export type ServiceFieldId = keyof ServiceFieldsText;

export interface ServiceVisual {
  /** 이미지 경로 (없으면 imageLabel 자리 표시) */
  image?: string;
  imageLabel: string;
}

export interface ServiceBlockItem extends ServiceVisual {
  title: string;
  description: string;
}

export interface ServiceCapability extends ServiceBlockItem {
  /** 카드 왼쪽 위 아이콘 (Icon 컴포넌트 이름) */
  icon: IconName;
}

export interface ServiceField {
  id: ServiceFieldId;
  /** 탭 이름 */
  label: string;
  overview: ServiceVisual & {
    eyebrow: string;
    /** '\n'은 줄바꿈 */
    title: string;
    description: string;
  };
  stats: { title: string; items: readonly Stat[] };
  strengths: { title: string; items: readonly ServiceBlockItem[] };
  capabilities: { title: string; items: readonly ServiceCapability[] };
}

interface ServiceMedia {
  id: ServiceFieldId;
  eyebrow: string;
  image?: string;
  strengths: readonly (string | undefined)[];
  capabilities: readonly { image?: string; icon: IconName }[];
}

const SERVICE_MEDIA: readonly ServiceMedia[] = [
  {
    id: "material",
    eyebrow: "MATERIAL SOLUTION",
    image: "/images/services/material/overview.webp",
    strengths: [
      "/images/services/material/strength-1.webp",
      "/images/services/material/strength-2.webp",
      "/images/services/material/strength-3.webp",
    ],
    capabilities: [
      { image: "/images/services/material/capability-1.webp", icon: "dashboard" },
      { image: "/images/services/material/capability-2.webp", icon: "assessment" },
      { image: "/images/services/material/capability-3.webp", icon: "verified_user" },
    ],
  },
  {
    id: "energy",
    eyebrow: "ENERGY",
    image: "/images/services/energy/overview.webp",
    strengths: [
      "/images/services/energy/strength-1.webp",
      "/images/services/energy/strength-2.webp",
      "/images/services/energy/strength-3.webp",
    ],
    capabilities: [
      { image: "/images/services/energy/capability-1.webp", icon: "dashboard" },
      { image: "/images/services/energy/capability-2.webp", icon: "assessment" },
      { image: "/images/services/energy/capability-3.webp", icon: "verified_user" },
    ],
  },
  {
    id: "logistics",
    eyebrow: "SMART LOGISTICS",
    image: "/images/services/logistics/overview.webp",
    strengths: [
      "/images/services/logistics/strength-1.webp",
      "/images/services/logistics/strength-2.webp",
      "/images/services/logistics/strength-3.webp",
    ],
    capabilities: [
      { image: "/images/services/logistics/capability-1.webp", icon: "dashboard" },
      { image: "/images/services/logistics/capability-2.webp", icon: "assessment" },
      { image: "/images/services/logistics/capability-3.webp", icon: "verified_user" },
    ],
  },
  {
    id: "engineering",
    eyebrow: "ENGINEERING",
    image: "/images/services/engineering/overview.webp",
    strengths: [
      "/images/services/engineering/strength-1.webp",
      "/images/services/engineering/strength-2.webp",
      "/images/services/engineering/strength-3.webp",
    ],
    capabilities: [
      { image: "/images/services/engineering/capability-1.webp", icon: "dashboard" },
      { image: "/images/services/engineering/capability-2.webp", icon: "assessment" },
      { image: "/images/services/engineering/capability-3.webp", icon: "verified_user" },
    ],
  },
];

/** 구조와 문구를 합쳐 화면에 쓸 분야 목록을 만듭니다. */
export function getServiceFields(text: ServiceFieldsText): ServiceField[] {
  return SERVICE_MEDIA.map((media) => {
    const { tab, overview, stats, strengths, capabilities } = text[media.id];
    return {
      id: media.id,
      label: tab,
      overview: { ...overview, eyebrow: media.eyebrow, image: media.image, imageLabel: "대표 이미지 (1440×640)" },
      stats,
      strengths: {
        title: strengths.title,
        items: strengths.items.map((item, index) => ({
          ...item,
          image: media.strengths[index],
          imageLabel: `강점 이미지 ${String(index + 1).padStart(2, "0")} (672×560)`,
        })),
      },
      capabilities: {
        title: capabilities.title,
        items: capabilities.items.map((item, index) => ({
          ...item,
          ...media.capabilities[index],
          imageLabel: "카드 배경 이미지 (464×520)",
        })),
      },
    };
  });
}

/** ?field= 값을 분야 id로 바꿉니다. 없거나 잘못된 값이면 첫 분야입니다. */
export function getServiceFieldId(value: string | string[] | undefined): ServiceFieldId {
  return (SERVICE_MEDIA.find((field) => field.id === value) ?? SERVICE_MEDIA[0]).id;
}
