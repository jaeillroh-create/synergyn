export const COMPANY = {
  nameFormal: "주식회사 시너지앤",
  nameBrand: "시너지앤",
  nameEn: "SynergyN",
  ceo: "노재일",
  businessNumber: "802-87-03684",
  ecommerceNumber: "2026-서울서초-0199",
  address: "서울특별시 서초구 양재천로21길 8, 301호(JD빌딩)",
  phone: "1688-0812",
  emailSupport: "support@synergyn.kr",
  emailContact: "contact@synergyn.kr",
  founded: "2025",
  domain: "synergyn.kr",
  url: "https://synergyn.kr",
} as const;

export const SERVICE = {
  name: "지원매치",
  nameEn: "jiwonmatch",
  url: "https://jiwonmatch.com",
  description: "AI 기반 지원사업 매칭 플랫폼",
} as const;

export const MISSION = {
  short: "공공 데이터의 격차를 줄입니다.",
  accent: "격차",
} as const;

export const METRICS = {
  totalSources: "250+",
  activePrograms: "1,243건",
  dailyNew: "매일 50+건",
  avgMatch: "평균 3.2건",
  diagnosisTime: "1분",
  baseDate: "2026.5",
} as const;

export const DATA_SOURCES = [
  {
    category: "중앙부처",
    items: [
      "중소벤처기업부",
      "산업통상자원부",
      "과학기술정보통신부",
      "고용노동부",
      "문화체육관광부",
    ],
  },
  {
    category: "통합 플랫폼",
    items: [
      "기업마당(비즈인포)",
      "소상공인24",
      "K-Startup",
      "정부24",
      "중소벤처기업진흥공단",
    ],
  },
  {
    category: "공공기관·광역",
    items: ["창업진흥원", "KOTRA", "KIAT", "서울특별시", "경기도"],
  },
  {
    category: "광역·기초·금융",
    items: ["부산광역시", "인천광역시", "강남구청", "신용보증기금"],
  },
] as const;

export const PRINCIPLES = [
  "기업 정보는 매칭 외 목적으로 사용하지 않습니다.",
  "데이터를 마케팅·광고 외 용도로 판매하지 않습니다.",
  "데이터 출처를 투명하게 공개합니다.",
  "자동 매칭 결과의 한계를 숨기지 않습니다.",
] as const;

export const NAV_LINKS = [
  { href: "/about", label: "회사 소개" },
  { href: "/products", label: "제품" },
  { href: "/trust", label: "데이터·신뢰" },
  { href: "/contact", label: "문의" },
] as const;
