/** 메인 */
export const home = {
  hero: {
    title: "신뢰로 연결하고\n기술로 앞서갑니다",
    /** '\n'은 sm(640px) 이상에서만 줄바꿈 */
    description: "LEESE는 소재·에너지·물류 분야의 통합 솔루션으로\n고객의 지속 가능한 성장을 함께 만들어 갑니다.",
    about: "회사 소개",
    contact: "문의하기",
  },
  business: {
    title: "산업의 기반을 만드는\nLEESE의 사업 분야",
    description: "소재부터 에너지, 물류, 엔지니어링까지 산업 전반을 아우르는 통합 솔루션을 제공합니다.",
    viewAll: "전체 사업 보기",
    sliderLabel: "사업 분야",
    more: "자세히 보기",
    /** 스크린 리더용. {title}에 사업 이름이 들어갑니다. */
    moreLabel: "{title} 자세히 보기",
    selectLabel: "{title} 카드 보기",
    items: {
      material: {
        title: "소재 솔루션",
        description: "고기능성 산업 소재를 개발·공급하여 고객사의 제품 경쟁력을 높입니다.",
      },
      energy: {
        title: "에너지",
        description: "신재생 에너지 발전과 효율화 솔루션으로 탄소중립을 앞당깁니다.",
      },
      logistics: {
        title: "스마트 물류",
        description: "자동화 설비와 데이터 기반 운영으로 빠르고 정확한 물류를 구현합니다.",
      },
      engineering: {
        title: "엔지니어링",
        description: "설계부터 시공·운영까지 산업 플랜트 전 과정을 책임집니다.",
      },
    },
  },
  about: {
    title: "고객과 함께 성장해 온\n25년의 신뢰",
    description: "LEESE는 1998년 설립 이후 산업 소재, 에너지, 물류 전반에서 고객의 문제를 함께 해결하며 신뢰를 쌓아 왔습니다.",
    link: "회사소개 바로가기",
    stats: [
      { value: "25", unit: "+", label: "년의 업력" },
      { value: "1,200", unit: "+", label: "누적 프로젝트" },
      { value: "38", unit: "개국", label: "해외 거점" },
      { value: "98", unit: "%", label: "고객 재계약률" },
    ],
  },
  esg: {
    title: "지속 가능한 내일을 위한\nLEESE의 ESG 경영",
    description: "환경, 사회, 지배구조 전 영역에서 책임 있는 경영으로 이해관계자와 함께 성장합니다.",
    link: "ESG 경영 보기",
    pillars: {
      E: { title: "Environment · 환경", description: "탄소 배출 저감과 자원 순환을 통해 환경 영향을 최소화합니다." },
      S: { title: "Social · 사회", description: "안전한 일터와 지역사회 상생으로 함께 성장합니다." },
      G: { title: "Governance · 지배구조", description: "투명하고 윤리적인 의사결정으로 신뢰를 지켜갑니다." },
    },
  },
  news: {
    title: "LEESE 소식",
    description: "공지사항, 보도자료 등 LEESE의 새로운 소식을 전해드립니다.",
    more: "더보기",
  },
} as const;
