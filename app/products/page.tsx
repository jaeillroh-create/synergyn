import type { Metadata } from "next";
import { Database, Sparkles, Plug, Building2 } from "lucide-react";
import { PageHeader } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { ProductShowcase } from "@/components/blocks/product-showcase";
import { ButtonLink } from "@/components/ui/button";
import { SoftwareAppJsonLd } from "@/components/seo/software-app-jsonld";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { SERVICE } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: COPY.meta.products.title,
  description: COPY.meta.products.description,
};

const VALUE_POINTS = [
  {
    title: "탐색 시간 90% 절감",
    description: "월 평균 20시간 → 2시간",
  },
  {
    title: "누락 방지",
    description: "마감 임박 공고 자동 알림",
  },
  {
    title: "사업계획서 초안",
    description: "공고 요건 기반 자동 작성",
  },
];

const SUB_CARDS = [
  {
    icon: Database,
    title: "데이터 파이프라인",
    description:
      "250+ 출처를 매일 자동 크롤링하고, 비정형 PDF·HTML 공고를 구조화 데이터로 변환합니다.",
  },
  {
    icon: Sparkles,
    title: "AI 매칭 엔진",
    description:
      "기업 조건(업종·규모·지역·이력)과 공고 요건을 비교해 적합도 등급(S/A/B/C/D)으로 변환합니다.",
  },
  {
    icon: Plug,
    title: "API · 연동",
    description:
      "파트너 시스템에 매칭 결과를 API로 제공하거나, 화이트라벨로 자체 브랜드 적용이 가능합니다.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <SoftwareAppJsonLd />
      <BreadcrumbJsonLd
        items={[
          { label: "홈", href: "/" },
          { label: "제품", href: "/products" },
        ]}
      />
      <PageHeader
        eyebrow="Products"
        title="제품"
        description={COPY.meta.products.description}
      />

      <section className="container-default pb-16 md:pb-24">
        <Card variant="default" padding="xl">
          <ProductShowcase
            title={SERVICE.name}
            subtitle={`(${SERVICE.nameEn}.com)`}
            description={
              <>
                <p>
                  기업 정보를 기반으로 250+ 출처의 지원사업 공고를 자동으로
                  매칭하고, 마감 임박·신규 적합 공고를 알림으로 전달합니다.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {VALUE_POINTS.map((point) => (
                    <li
                      key={point.title}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-stone-900">
                        {point.title}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        {point.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            }
            ctaHref={SERVICE.url}
            secondaryCtaLabel={COPY.cta.primary}
            secondaryCtaHref="/contact"
          />
        </Card>
      </section>

      <section className="section-default bg-stone-50">
        <div className="container-default">
          <div className="mb-12 max-w-2xl">
            <span className="text-overline mb-3 inline-block">Architecture</span>
            <h2 className="text-section-title">
              {SERVICE.name}을 지탱하는 데이터 인프라
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {SUB_CARDS.map(({ icon: Icon, title, description }) => (
              <Card key={title} variant="default" padding="lg">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-synergy-50 text-synergy-600">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="text-card-title">{title}</h3>
                <p className="text-body mt-3 text-stone-600 keep-all">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <Card variant="accent" padding="xl">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="md:max-w-2xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-white text-synergy-600">
                  <Building2 className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h2 className="text-card-title">
                  파트너 · 화이트라벨 도입을 고려 중이신가요?
                </h2>
                <p className="text-body mt-3 text-stone-700 keep-all">
                  공공기관·금융기관·컨설팅사와 데이터 제휴, API 연동, 화이트라벨
                  도입을 논의할 수 있습니다.
                </p>
              </div>
              <ButtonLink variant="primary" size="lg" href="/contact">
                {COPY.cta.primary}
              </ButtonLink>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
