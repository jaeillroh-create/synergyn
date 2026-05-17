import { Database, Sparkles, Bell } from "lucide-react";
import Link from "next/link";
import { HeroBlock } from "@/components/blocks/hero-block";
import { FeatureCards } from "@/components/blocks/feature-cards";
import { StatGrid } from "@/components/blocks/stat-grid";
import { ProductShowcase } from "@/components/blocks/product-showcase";
import { CtaBlock } from "@/components/blocks/cta-block";
import { SectionHeading } from "@/components/ui/heading";
import { METRICS, SERVICE } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export default function HomePage() {
  return (
    <>
      <HeroBlock />

      <section className="section-default bg-stone-50">
        <div className="container-default">
          <SectionHeading
            eyebrow="What we do"
            title="우리가 하는 일"
            description="흩어진 공고를 수집·구조화하고, 기업 조건에 맞춰 추천하며, 놓치지 않도록 알립니다."
          />
          <div className="mt-12">
            <FeatureCards
              items={[
                {
                  icon: Database,
                  title: "데이터 수집",
                  description:
                    "250+ 출처의 공고를 매일 자동 수집하고, 비정형 텍스트를 구조화합니다.",
                },
                {
                  icon: Sparkles,
                  title: "AI 매칭",
                  description:
                    "기업 조건과 공고 요건을 비교 분석해 적합도 등급(S/A/B/C/D)으로 변환합니다.",
                },
                {
                  icon: Bell,
                  title: "알림 전달",
                  description:
                    "마감 임박 공고를 자동 알림하고, 신규 적합 공고를 즉시 전달합니다.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <SectionHeading
            eyebrow="By the numbers"
            title="운영 데이터"
            description="공허한 마케팅 문구 대신 실제 운영 중인 수치를 공개합니다."
          />
          <div className="mt-12">
            <StatGrid
              items={[
                {
                  value: METRICS.totalSources,
                  label: "출처",
                  caption: "정부·민간·지자체 통합",
                },
                {
                  value: "1,243",
                  unit: "건",
                  label: "현재 접수 중 공고",
                  caption: `${METRICS.baseDate} 기준`,
                },
                {
                  value: "50+",
                  unit: "건",
                  label: "매일 신규 수집",
                  caption: "자동 파이프라인",
                },
                {
                  value: "3.2",
                  unit: "건",
                  label: "평균 매칭",
                  caption: "기업당, 운영 데이터",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section-large bg-stone-50">
        <div className="container-default">
          <ProductShowcase
            title={SERVICE.name}
            subtitle={`(${SERVICE.nameEn}.com)`}
            description={
              <p>
                기업 정보만 입력하면 250+ 출처의 지원사업 중 우리 회사 조건에
                맞는 공고를 자동으로 추천합니다. 마감 임박 공고와 신규 적합
                공고는 알림으로 즉시 전달됩니다.
              </p>
            }
            ctaHref={SERVICE.url}
            secondaryCtaLabel={COPY.cta.primary}
            secondaryCtaHref="/contact"
          />
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <Link
            href="/trust"
            className="card-interactive group block rounded-2xl border border-stone-200 bg-white p-8 md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-9">
                <span className="text-overline mb-3 inline-block">Trust</span>
                <h3 className="text-card-title">
                  데이터를 어떻게 다루는지 궁금하신가요?
                </h3>
                <p className="text-body mt-3 text-stone-600 keep-all">
                  수집 대상 출처·갱신 주기·보안 정책을 공개합니다.
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <span className="link-styled text-sm font-semibold">
                  자세히 보기 →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <CtaBlock
        title="지금 바로 시작하세요"
        description="데이터 제휴, 파트너 연동, 기업 도입 문의를 환영합니다."
        primaryCta={{ label: COPY.cta.primary, href: "/contact" }}
        secondaryCta={{
          label: COPY.cta.secondary,
          href: SERVICE.url,
          external: true,
        }}
      />
    </>
  );
}
