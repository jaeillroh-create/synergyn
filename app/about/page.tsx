import type { Metadata } from "next";
import { BrandName } from "@/components/ui/brand-name";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/heading";
import { PrinciplesBlock } from "@/components/blocks/principles-block";
import { PRINCIPLES, MISSION } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: COPY.meta.about.title,
  description: COPY.meta.about.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="회사 소개"
        description={COPY.meta.about.description}
      />

      <section className="container-default pb-16 md:pb-24">
        <Card variant="accent" padding="xl">
          <p className="text-quote keep-all">
            공공 데이터의{" "}
            <span className="font-black text-synergy-600">{MISSION.accent}</span>를
            줄입니다.
          </p>

          <div className="mt-10 space-y-6">
            <p className="text-body-lg text-stone-700 keep-all">
              <BrandName />은 공공·지자체·유관기관에 흩어진 지원사업 정보를
              체계적으로 수집·구조화하고, 기업 조건에 맞춰 추천·알림하는
              서비스를 만듭니다.
            </p>
            <p className="text-body-lg text-stone-700 keep-all">
              한국 기업이 받을 수 있는 정책자금은 매년 수십조 원 규모지만,
              정보가 250개 이상 사이트에 흩어져 있어 많은 기업이 자기에게 맞는
              사업을 놓치고 있습니다. <BrandName />은 이 격차를 데이터와 AI로
              줄이고 있습니다.
            </p>
          </div>
        </Card>
      </section>

      <section className="section-default bg-stone-50">
        <div className="container-default">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <span className="text-overline mb-3 inline-block">Problem</span>
              <h2 className="text-section-title">우리가 해결하는 문제</h2>
              <ul className="text-body mt-6 space-y-3 text-stone-700">
                <li className="keep-all">
                  · 공고가 흩어져 있어 탐색 비용이 크고 누락이 잦습니다.
                </li>
                <li className="keep-all">
                  · 기업 특성에 맞는 사업을 선별하기가 어렵습니다.
                </li>
                <li className="keep-all">
                  · 마감일·신청 절차를 따라가기 힘듭니다.
                </li>
              </ul>
            </div>
            <div>
              <span className="text-overline mb-3 inline-block">Approach</span>
              <h2 className="text-section-title">우리의 접근</h2>
              <ul className="text-body mt-6 space-y-3 text-stone-700">
                <li className="keep-all">
                  · 250+ 출처의 비정형 공고를 매일 자동 수집·구조화합니다.
                </li>
                <li className="keep-all">
                  · 기업 조건과 공고 요건을 매칭하는 AI 엔진을 운영합니다.
                </li>
                <li className="keep-all">
                  · API·화이트라벨로 파트너 시스템과 연동 가능합니다.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <PrinciplesBlock items={PRINCIPLES} />
        </div>
      </section>

      <section className="container-default pb-20 md:pb-28">
        <Card variant="inverse" padding="xl">
          <span className="text-overline mb-3 inline-block text-stone-300">
            Vision
          </span>
          <p className="text-quote text-white keep-all">
            지원사업 정보가 누구에게나 동등하게 닿는 환경을 만들고 싶습니다.
          </p>
          <p className="text-body-lg mt-6 max-w-2xl text-stone-300 keep-all">
            규모와 인맥에 관계없이, 우리 회사에 맞는 사업을 알 수 있어야
            합니다. <BrandName />은 데이터와 AI로 그 격차를 메우고 있습니다.
          </p>
        </Card>
      </section>
    </>
  );
}
