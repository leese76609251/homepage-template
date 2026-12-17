/**
 * 서비스소개 사업 분야 데이터 — Figma '서비스소개 - 분야 탭'
 *
 * - 4개 분야는 같은 구조(Overview · Stats · Strengths · Capabilities)를 쓰고 데이터만 다릅니다.
 * - 배열 순서가 탭 순서이며, 첫 항목이 기본 선택입니다.
 * - id는 주소의 ?field= 값으로 쓰입니다(예: /services?field=energy). 바꾸면 기존 링크가 첫 분야로 열립니다.
 * - 소재 솔루션은 Figma 문구, 나머지 3개 분야는 예시 문구입니다. 실제 내용으로 교체합니다.
 * - 예시 사진입니다. 같은 경로의 파일을 바꾸거나 image를 수정합니다. image가 없으면 imageLabel 자리 표시가 보입니다.
 * - 이미지: public/images/services/{분야 id}/ (Unsplash License, 무료·상업적 사용 가능, 출처 표기 불필요) — https://unsplash.com/photos/{ID}
 *   material: overview=lLk1IjQLoH4, strength-1=cyhgWD1i_fA, strength-2=UKs_rzIYE6M, strength-3=rgKX4o2xSqI, capability-1=sz65ZL07_kU, capability-2=37mW7MvAOvU, capability-3=WDCE0T4khsE
 *   energy: overview=QQRumEY3PrM, strength-1=wmaP3Tl80ww, strength-2=VuR4oHZ3ucc, strength-3=mm8XW5K9Q74, capability-1=MXzs0BSSPHc, capability-2=gm8k5MPO8L8, capability-3=0tVDz5Tc-SU
 *   logistics: overview=h2rWePLKxvs, strength-1=8gr6bObQLOI, strength-2=lZZ_yiDelrA, strength-3=VnMbc9Szs-E, capability-1=OtbeW0R6RFo, capability-2=0A7YwYhZhWw, capability-3=3B5Hf9_PLpU
 *   engineering: overview=1uvJa08dNfQ, strength-1=hhXTjR9RrqY, strength-2=hoivM01c-vg, strength-3=UWU_i03dNq4, capability-1=8zAWwaJMDPw, capability-2=Un-6cY9lYpA, capability-3=L-RSVfhluGw
 */
import type { IconName } from "@/components/common/Icon";
import type { Stat } from "@/components/user/StatItem";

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
  id: string;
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

export const SERVICE_FIELDS: readonly ServiceField[] = [
  {
    id: "material",
    label: "소재 솔루션",
    overview: {
      eyebrow: "MATERIAL SOLUTION",
      title: "고기능성 소재로\n산업의 경쟁력을 높입니다",
      description:
        "LEESE는 엔지니어링 플라스틱부터 친환경 복합 소재까지 산업별 요구에 맞는 소재를 연구·개발하고, 안정적인 공급망을 통해 고객사의 제품 경쟁력을 높입니다.",
      image: "/images/services/material/overview.webp",
      imageLabel: "소재 솔루션 대표 이미지 (1440×640)",
    },
    stats: {
      title: "수치로 증명하는\n소재 솔루션의 경쟁력",
      items: [
        { value: "1,200", unit: "+", label: "공급 소재 라인업(종)" },
        { value: "350", unit: "+", label: "누적 고객사" },
        { value: "98.7", unit: "%", label: "정시 납기 준수율" },
      ],
    },
    strengths: {
      title: "소재 전문성에 기술력을 더해\n산업의 흐름을 연결합니다.",
      items: [
        {
          title: "고객 맞춤형 소재 개발",
          description: "고객사의 제품 사양과 공정 조건을 분석해 최적의 배합과 물성을 갖춘 맞춤형 소재를 공동 개발합니다.",
          image: "/images/services/material/strength-1.webp",
          imageLabel: "강점 이미지 01 (672×560)",
        },
        {
          title: "친환경·재활용 소재 전환",
          description: "바이오 기반·재생 원료 소재로의 전환을 지원해 고객사의 탄소 저감 목표 달성을 돕습니다.",
          image: "/images/services/material/strength-2.webp",
          imageLabel: "강점 이미지 02 (672×560)",
        },
        {
          title: "기술 컨설팅 및 사후 지원",
          description: "소재 선정부터 양산 적용, 품질 이슈 대응까지 전담 엔지니어가 전 과정을 함께합니다.",
          image: "/images/services/material/strength-3.webp",
          imageLabel: "강점 이미지 03 (672×560)",
        },
      ],
    },
    capabilities: {
      title: "소재 산업에 특화된 운영 역량으로\n안정적인 공급망을 구축합니다.",
      items: [
        {
          title: "안정적인 대량 공급 역량",
          description: "국내외 생산 거점과 전용 물류망을 기반으로 연간 12만 톤 규모의 소재를 안정적으로 공급합니다.",
          image: "/images/services/material/capability-1.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "dashboard",
        },
        {
          title: "공급망 리스크 대응 역량",
          description: "다중 조달 루트와 실시간 재고 모니터링으로 원자재 수급 변동에 신속하게 대응합니다.",
          image: "/images/services/material/capability-2.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "assessment",
        },
        {
          title: "품질·안전 관리 역량",
          description: "국제 품질 인증 기준에 따른 전수 검사와 이력 관리로 균일한 품질을 보장합니다.",
          image: "/images/services/material/capability-3.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "verified_user",
        },
      ],
    },
  },
  {
    id: "energy",
    label: "에너지",
    overview: {
      eyebrow: "ENERGY",
      title: "깨끗한 에너지로\n탄소중립의 내일을 앞당깁니다",
      description:
        "LEESE는 태양광·풍력 발전소의 개발부터 운영까지 책임지고, 에너지 저장과 효율화 솔루션으로 고객사의 에너지 비용과 탄소 배출을 함께 줄입니다.",
      image: "/images/services/energy/overview.webp",
      imageLabel: "에너지 대표 이미지 (1440×640)",
    },
    stats: {
      title: "수치로 증명하는\n에너지 사업의 경쟁력",
      items: [
        { value: "820", unit: "MW", label: "누적 발전 설비 용량" },
        { value: "140", unit: "+", label: "운영 중인 발전소" },
        { value: "99.2", unit: "%", label: "발전소 평균 가동률" },
      ],
    },
    strengths: {
      title: "발전부터 운영까지\n에너지 전 과정을 책임집니다.",
      items: [
        {
          title: "신재생 발전소 EPC",
          description: "부지 검토와 인허가, 설계·조달·시공까지 발전소 건설 전 과정을 한 번에 수행합니다.",
          image: "/images/services/energy/strength-1.webp",
          imageLabel: "강점 이미지 01 (672×560)",
        },
        {
          title: "에너지 저장 시스템(ESS)",
          description: "발전량 변동을 보완하는 저장 설비로 전력 품질을 높이고 피크 요금을 낮춥니다.",
          image: "/images/services/energy/strength-2.webp",
          imageLabel: "강점 이미지 02 (672×560)",
        },
        {
          title: "통합 원격 관제",
          description: "전국 발전소를 실시간으로 모니터링하고 이상 징후를 미리 감지해 가동 중단을 줄입니다.",
          image: "/images/services/energy/strength-3.webp",
          imageLabel: "강점 이미지 03 (672×560)",
        },
      ],
    },
    capabilities: {
      title: "현장 경험과 데이터로\n발전 효율을 끌어올립니다.",
      items: [
        {
          title: "발전 효율 최적화 역량",
          description: "기상 데이터와 설비 이력을 분석해 발전량을 예측하고 설비 운영을 최적화합니다.",
          image: "/images/services/energy/capability-1.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "dashboard",
        },
        {
          title: "전력 거래 대응 역량",
          description: "REC·PPA 등 다양한 거래 구조를 설계해 고객사의 재생에너지 전환을 지원합니다.",
          image: "/images/services/energy/capability-2.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "assessment",
        },
        {
          title: "안전·환경 관리 역량",
          description: "정기 안전 점검과 환경 영향 관리로 지역과 함께하는 발전소를 운영합니다.",
          image: "/images/services/energy/capability-3.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "verified_user",
        },
      ],
    },
  },
  {
    id: "logistics",
    label: "스마트 물류",
    overview: {
      eyebrow: "SMART LOGISTICS",
      title: "데이터로 움직이는\n빠르고 정확한 물류",
      description:
        "LEESE는 자동화 물류 센터와 데이터 기반 운영 시스템으로 입고부터 배송까지 전 과정을 연결해, 고객사의 물류 비용을 줄이고 납기를 앞당깁니다.",
      image: "/images/services/logistics/overview.webp",
      imageLabel: "스마트 물류 대표 이미지 (1440×640)",
    },
    stats: {
      title: "수치로 증명하는\n스마트 물류의 경쟁력",
      items: [
        { value: "24", unit: "개", label: "국내외 물류 거점" },
        { value: "45", unit: "만 건", label: "일 평균 처리 물량" },
        { value: "99.8", unit: "%", label: "출고 정확도" },
      ],
    },
    strengths: {
      title: "자동화와 데이터로\n물류의 흐름을 바꿉니다.",
      items: [
        {
          title: "자동화 풀필먼트 센터",
          description: "로봇 피킹과 자동 분류 설비로 대량 주문도 빠르고 정확하게 처리합니다.",
          image: "/images/services/logistics/strength-1.webp",
          imageLabel: "강점 이미지 01 (672×560)",
        },
        {
          title: "실시간 운송 관리",
          description: "차량 위치와 배송 상태를 실시간으로 공유해 고객이 물류 흐름을 한눈에 확인합니다.",
          image: "/images/services/logistics/strength-2.webp",
          imageLabel: "강점 이미지 02 (672×560)",
        },
        {
          title: "수요 예측 기반 재고 운영",
          description: "판매 데이터를 분석해 적정 재고를 유지하고 품절과 과잉 재고를 함께 줄입니다.",
          image: "/images/services/logistics/strength-3.webp",
          imageLabel: "강점 이미지 03 (672×560)",
        },
      ],
    },
    capabilities: {
      title: "산업별 물류에 맞춘 운영 역량으로\n공급망을 연결합니다.",
      items: [
        {
          title: "콜드체인 운영 역량",
          description: "온도 민감 화물을 위한 전용 창고와 차량으로 품질을 지키며 운송합니다.",
          image: "/images/services/logistics/capability-1.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "dashboard",
        },
        {
          title: "국제 물류 연계 역량",
          description: "해상·항공 운송과 통관을 연계해 해외 거점까지 끊김 없는 물류를 제공합니다.",
          image: "/images/services/logistics/capability-2.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "assessment",
        },
        {
          title: "물류 컨설팅 역량",
          description: "현재 물류 구조를 진단하고 거점·동선·인력 운영의 개선안을 제시합니다.",
          image: "/images/services/logistics/capability-3.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "verified_user",
        },
      ],
    },
  },
  {
    id: "engineering",
    label: "엔지니어링",
    overview: {
      eyebrow: "ENGINEERING",
      title: "설계부터 운영까지\n산업 현장을 완성합니다",
      description:
        "LEESE는 산업 플랜트와 생산 설비의 기본 설계부터 시공, 시운전, 유지보수까지 전 과정을 수행하며 고객사의 생산 현장을 안정적으로 구축합니다.",
      image: "/images/services/engineering/overview.webp",
      imageLabel: "엔지니어링 대표 이미지 (1440×640)",
    },
    stats: {
      title: "수치로 증명하는\n엔지니어링의 경쟁력",
      items: [
        { value: "480", unit: "+", label: "수행 플랜트 프로젝트" },
        { value: "320", unit: "명", label: "전문 엔지니어" },
        { value: "0", unit: "건", label: "최근 5년 중대 재해" },
      ],
    },
    strengths: {
      title: "검증된 기술력으로\n복잡한 프로젝트를 해결합니다.",
      items: [
        {
          title: "통합 EPC 수행",
          description: "설계·조달·시공을 하나의 조직이 맡아 일정과 비용 리스크를 줄입니다.",
          image: "/images/services/engineering/strength-1.webp",
          imageLabel: "강점 이미지 01 (672×560)",
        },
        {
          title: "디지털 트윈 설계",
          description: "3D 모델과 시뮬레이션으로 시공 전에 간섭과 공정 문제를 미리 찾아냅니다.",
          image: "/images/services/engineering/strength-2.webp",
          imageLabel: "강점 이미지 02 (672×560)",
        },
        {
          title: "설비 유지보수 서비스",
          description: "예방 정비 계획과 긴급 출동 체계로 설비 가동률을 높게 유지합니다.",
          image: "/images/services/engineering/strength-3.webp",
          imageLabel: "강점 이미지 03 (672×560)",
        },
      ],
    },
    capabilities: {
      title: "현장 중심의 관리 역량으로\n안전하고 정확하게 완성합니다.",
      items: [
        {
          title: "프로젝트 관리 역량",
          description: "전담 PM이 일정·원가·품질을 통합 관리해 약속한 기간 안에 완공합니다.",
          image: "/images/services/engineering/capability-1.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "dashboard",
        },
        {
          title: "안전 보건 관리 역량",
          description: "국제 안전 보건 경영 기준에 따라 현장 위험을 사전에 평가하고 관리합니다.",
          image: "/images/services/engineering/capability-2.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "assessment",
        },
        {
          title: "시운전·최적화 역량",
          description: "준공 후 시운전과 성능 검증을 거쳐 설계 성능이 현장에서 그대로 나오도록 맞춥니다.",
          image: "/images/services/engineering/capability-3.webp",
          imageLabel: "카드 배경 이미지 (464×520)",
          icon: "verified_user",
        },
      ],
    },
  },
];

/** ?field= 값으로 분야를 찾습니다. 없거나 잘못된 값이면 첫 분야입니다. */
export function getServiceField(id: string | string[] | undefined): ServiceField {
  return SERVICE_FIELDS.find((field) => field.id === id) ?? SERVICE_FIELDS[0];
}
