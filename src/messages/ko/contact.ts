/** 문의하기. 문의 유형 이름은 관리자와 함께 쓰므로 constants/inquiry.ts에 있습니다. */
export const contact = {
  description: "궁금하신 사항을 남겨 주시면 담당자가 빠르게 답변드리겠습니다.",
  info: {
    title: "프로젝트 상담부터\n제휴 제안까지",
    description: "문의를 남겨 주시면 영업일 기준 2일 이내에 담당자가 연락드립니다.",
    /** 값은 constants/company.ts */
    labels: { tel: "대표전화", email: "이메일", businessHours: "운영시간" },
  },
  form: {
    fields: {
      type: { label: "문의 유형", placeholder: "문의 유형을 선택하세요" },
      company: { label: "회사명", placeholder: "회사명을 입력하세요" },
      name: { label: "담당자명", placeholder: "이름을 입력하세요" },
      phone: { label: "연락처", placeholder: "010-0000-0000" },
      email: { label: "이메일", placeholder: "example@company.com" },
      title: { label: "제목", placeholder: "제목을 입력하세요" },
      message: { label: "문의 내용", placeholder: "문의하실 내용을 자세히 입력해 주세요." },
    },
    /** 개인정보 수집 안내. 법적 문구이므로 적용 프로젝트마다 확인합니다. */
    privacy: [
      "수집 항목: 회사명, 담당자명, 연락처, 이메일",
      "수집 목적: 문의 내용 확인 및 답변",
      "보유 기간: 문의 처리 완료 후 1년",
    ],
    agree: "개인정보 수집 및 이용에 동의합니다. (필수)",
    submit: "문의 접수하기",
    submitting: "접수 중입니다…",
    done: {
      title: "문의가 접수되었습니다.",
      description: "영업일 기준 2일 이내에 담당자가 입력하신 연락처로 답변드리겠습니다.",
      again: "새 문의 작성",
    },
    /** 서버 검사 오류 (lib/inquiry.ts). {max}는 글자 수 제한으로 바뀝니다. */
    errors: {
      type: "문의 유형을 선택해 주세요.",
      companyMax: "회사명은 {max}자 이내로 입력해 주세요.",
      name: "담당자명을 입력해 주세요.",
      nameMax: "담당자명은 {max}자 이내로 입력해 주세요.",
      phone: "연락처를 입력해 주세요.",
      phoneInvalid: "연락처를 정확히 입력해 주세요. (예: 010-1234-5678)",
      email: "이메일을 입력해 주세요.",
      emailInvalid: "이메일 주소를 정확히 입력해 주세요. (예: name@company.com)",
      title: "제목을 입력해 주세요.",
      titleMax: "제목은 {max}자 이내로 입력해 주세요.",
      message: "문의 내용을 입력해 주세요.",
      messageMax: "문의 내용은 {max}자 이내로 입력해 주세요.",
      agree: "개인정보 수집 및 이용에 동의해 주세요.",
      saveFailed: "일시적인 오류로 문의를 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.",
    },
  },
} as const;
