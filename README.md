# SynergyN — synergyn.kr

주식회사 시너지앤(SynergyN) 코퍼레이트 웹사이트.

> **미션**: 공공 데이터의 격차를 줄입니다.

## 기술 스택

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 3
- Pretendard Variable (self-hosted)
- Lucide React
- Vercel Analytics

## 디자인 시그니처

- **Synergy Indigo** `#2E4FBF` — 차별화된 강조색
- **Warm Stone gray** — 한국 SaaS 95%가 쓰는 cool gray와 차별화
- **Mixed-weight 헤딩** — "공공 데이터의 **격차**를 줄입니다."
- **'N' / '앤' 시그니처** — 회사명 표기 시 마지막 음절 강조
- **격식체 카피** — `lib/copy.ts`로 통일

## 시작하기

```bash
pnpm install
pnpm dev
```

## 빌드 & 배포

```bash
pnpm build
pnpm start
```

배포는 Vercel에서 `main` 브랜치를 자동 배포합니다.

## 디렉토리 구조

```
synergyn/
├── app/                  # App Router 페이지
├── components/
│   ├── layout/           # Header, Footer
│   ├── ui/               # Button, Card, Badge 등 기본
│   ├── blocks/           # 페이지 섹션
│   └── seo/              # JSON-LD
├── lib/                  # constants, copy, utils
└── public/               # 정적 자산, 폰트
```

## 작업 로드맵

- [x] Sprint 1 — 프로젝트 셋업 + 디자인 토큰 v2 적용
- [ ] Sprint 2 — UI 기본 + 시그니처 컴포넌트 (BrandName, FloatingCTA)
- [ ] Sprint 3 — Home / About / Products
- [ ] Sprint 4 — Contact / Trust / 법적 페이지
- [ ] Sprint 5 — 폴리싱 + 배포

## TODO (자산)

- [x] `public/logo.svg` — 텍스트 placeholder (디자인 확정 시 교체)
- [x] `public/og.svg` — 1200×630 placeholder (Twitter용 .png 변환 권장)
- [x] `public/icon.svg` — placeholder favicon
- [ ] `public/favicon.ico` — 레거시 favicon (선택)
- [x] `public/jiwonmatch-preview.svg` — UI 목업 placeholder
- [ ] 실제 디자인 자산은 v4 §19-2에 따라 PR 코멘트로 확정

## 회사 정보

- (주)시너지앤 · 대표 노재일
- 사업자등록번호 802-87-03684
- 통신판매업신고 2026-서울서초-0199
- 서울특별시 서초구 양재천로21길 8, 301호(JD빌딩)
- 유선 1688-0812
- 일반 문의 support@synergyn.kr
- 도입 문의 contact@synergyn.kr
