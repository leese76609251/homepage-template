/** ESG */
export const esg = {
  description: "환경·사회·지배구조 전 영역에서 지속 가능한 가치를 만들어 갑니다.",
  intro: {
    title: "지속 가능한 성장을 위한\nLEESE의 약속",
    description:
      "LEESE는 2020년 ESG 위원회를 출범한 이후, 환경·사회·지배구조 각 영역의 핵심 과제를 선정하고 이행 성과를 투명하게 공개하고 있습니다.",
  },
  strategy: {
    label: "ESG 추진 전략",
    items: {
      E: {
        title: "환경 경영",
        description: "기후 변화 대응과 자원 순환을 핵심 과제로 삼아 사업 전 과정의 환경 영향을 줄여 나갑니다.",
        features: ["2040 탄소 중립 로드맵 수립", "사업장 재생에너지 전환 확대", "폐기물 재활용률 95% 달성"],
      },
      S: {
        title: "사회적 책임",
        description: "임직원의 안전과 성장, 협력사와의 상생, 지역사회 공헌으로 함께 성장하는 가치를 만듭니다.",
        features: ["중대재해 Zero 안전보건 경영", "협력사 동반성장 프로그램 운영", "지역사회 교육·환경 봉사 활동"],
      },
      G: {
        title: "투명한 지배구조",
        description: "독립적인 이사회 운영과 윤리경영으로 이해관계자의 신뢰를 높입니다.",
        features: ["사외이사 과반의 독립적 이사회", "ESG 위원회 및 리스크 관리 체계", "윤리경영 및 내부 신고 제도 운영"],
      },
    },
  },
  goals: {
    title: "2030 ESG 핵심 목표",
    description: "LEESE는 정량 목표를 설정하고 매년 이행 현황을 공개합니다.",
    stats: [
      { value: "50", unit: "%", label: "친환경 사업 매출 비중" },
      { value: "40", unit: "%", label: "탄소 배출 감축 (2020년 대비)" },
      { value: "0", unit: "건", label: "중대재해" },
      { value: "100", unit: "%", label: "협력사 ESG 평가 참여" },
    ],
  },
  report: {
    title: "지속가능경영보고서",
    description: "LEESE의 ESG 전략과 연간 성과를 보고서로 확인하실 수 있습니다.",
    /** 파일 이름. {year}에 연도가 들어갑니다. */
    fileTitle: "{year} 지속가능경영보고서",
  },
} as const;
