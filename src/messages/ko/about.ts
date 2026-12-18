/** 회사소개 */
export const about = {
  /** 검색 결과·공유 미리보기 설명 (화면에는 보이지 않음) */
  description: "산업의 내일을 함께 만드는 신뢰의 파트너, LEESE의 개요와 비전, 연혁을 소개합니다.",
  overview: {
    title: "산업의 내일을 함께 만드는\n신뢰의 파트너, LEESE",
    /** 대표 인사말 */
    message: [
      "LEESE는 1998년 산업 소재 유통으로 출발해 에너지, 스마트 물류, 엔지니어링까지 사업 영역을 넓히며 산업의 기반을 만들어 왔습니다.",
      "우리는 고객이 마주한 문제를 가장 가까이에서 이해하고, 검증된 기술과 경험으로 실질적인 해법을 제시하는 것을 사명으로 삼고 있습니다.",
      "앞으로도 LEESE는 환경과 사회, 그리고 이해관계자와 함께 성장하는 지속 가능한 경영으로 고객의 내일을 함께 준비하겠습니다.",
    ],
    ceoTitle: "LEESE 대표이사",
  },
  companyInfo: {
    title: "회사 개요",
    /** 값은 constants/company.ts */
    labels: {
      name: "회사명",
      ceo: "대표이사",
      foundedAt: "설립일",
      employees: "임직원 수",
      businessAreas: "사업 분야",
      address: "본사",
      tel: "대표전화",
    },
  },
  numbers: {
    title: "숫자로 보는 LEESE",
    /** 지표 기준일 */
    baseDate: "2026년 12월 기준",
    stats: [
      { value: "1.2", unit: "조원", label: "연 매출액" },
      { value: "1,250", unit: "명", label: "임직원" },
      { value: "38", unit: "개국", label: "해외 거점" },
      { value: "1,200", unit: "+", label: "누적 프로젝트" },
    ],
  },
  vision: {
    title: "지속 가능한 산업 생태계를 선도하는\n글로벌 솔루션 파트너",
    description: "LEESE는 2030년까지 친환경 사업 매출 비중 50% 달성을 목표로 지속 가능한 성장을 이어갑니다.",
    values: [
      { title: "신뢰 · Trust", description: "약속을 지키는 책임감으로 고객과 오랜 신뢰를 쌓습니다." },
      { title: "혁신 · Innovation", description: "끊임없는 기술 혁신으로 더 나은 해법을 제시합니다." },
      { title: "상생 · Partnership", description: "협력사·지역사회와 함께 성장하는 가치를 만듭니다." },
    ],
  },
  history: {
    title: "LEESE가 걸어온 길",
    yearsLabel: "연도 선택",
    /** 연도별 내용. 연도 순서와 이미지는 components/user/about/HistorySection에 있습니다. 2015년 외 항목은 예시 문구입니다. */
    entries: {
      "2026": {
        title: "글로벌 거점 38개국 확대와\n임직원 1,250명 돌파",
        description: "북미·유럽 거점을 새로 열어 해외 고객 대응 체계를 갖추고, 함께하는 구성원이 1,250명을 넘어섰습니다.",
      },
      "2023": {
        title: "스마트 물류 통합 플랫폼 출시",
        description: "입고부터 배송까지 실시간으로 관리하는 통합 물류 플랫폼을 선보이며 스마트 물류 사업을 본격화했습니다.",
      },
      "2020": {
        title: "엔지니어링 사업 부문 신설",
        description: "설계·시공·유지관리를 아우르는 엔지니어링 부문을 신설해 프로젝트 전 과정을 책임지는 체계를 갖췄습니다.",
      },
      "2015": {
        title: "신재생 에너지 사업 진출과\n유가증권시장 상장",
        description: "태양광 발전 EPC 사업을 시작하며 에너지 분야로 사업을 확장했고, 같은 해 유가증권시장(KOSPI)에 상장했습니다.",
      },
      "2008": {
        title: "소재 기술연구소 설립",
        description: "고기능성 산업 소재를 직접 개발하는 기술연구소를 세워 유통을 넘어 솔루션 기업으로 도약했습니다.",
      },
      "1998": {
        title: "LEESE 설립",
        description: "산업 소재 유통 회사로 출발해 고객 곁에서 문제를 함께 해결하는 파트너의 첫걸음을 내디뎠습니다.",
      },
    },
  },
} as const;
