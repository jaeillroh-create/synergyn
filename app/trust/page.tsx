import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { DataSourceList } from "@/components/blocks/data-source-list";
import { PrinciplesBlock } from "@/components/blocks/principles-block";
import { BrandName } from "@/components/ui/brand-name";
import { PRINCIPLES, METRICS } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: COPY.meta.trust.title,
  description: COPY.meta.trust.description,
};

export default function TrustPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trust"
        title="데이터·신뢰"
        description={COPY.meta.trust.description}
      />

      <section className="container-default pb-16">
        <div className="grid gap-6 text-body text-stone-700 md:grid-cols-2">
          <p className="keep-all">
            <BrandName />은 공공·지자체·유관기관 사이트에 흩어진 지원사업
            정보를 매일 자동 수집해 구조화하고, 이를 토대로 기업 맞춤 추천
            서비스를 제공합니다.
          </p>
          <p className="keep-all">
            데이터의 출처·처리 방식·보안 정책을 투명하게 공개합니다. 자동 매칭의
            한계 역시 숨기지 않습니다. 의문이 있으시면 언제든{" "}
            <Link href="/contact" className="link-styled font-semibold">
              문의
            </Link>
            해 주세요.
          </p>
        </div>
      </section>

      <section className="section-default bg-stone-50">
        <div className="container-default">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-overline mb-3 inline-block">Section 01</span>
              <h2 className="text-section-title">데이터 출처</h2>
            </div>
            <p className="text-caption text-stone-500">
              {METRICS.baseDate} 기준 노출 가능 19개 기관 + 추가 출처
            </p>
          </div>
          <DataSourceList />
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="text-overline mb-3 inline-block">
                Section 02
              </span>
              <h2 className="text-section-title">데이터 처리 방식</h2>
            </div>
            <div className="md:col-span-8">
              <ul className="grid gap-4">
                {[
                  {
                    title: "자동 수집",
                    body: "공식 공고 페이지를 매일 1회 이상 크롤링합니다. 사이트 약관과 robots 정책을 준수합니다.",
                  },
                  {
                    title: "구조화",
                    body: "비정형 텍스트·PDF·HTML 공고를 항목별(대상·기간·예산·접수처)로 구조화합니다.",
                  },
                  {
                    title: "갱신",
                    body: "신규/마감/수정을 감지하고, 기업별 적합 공고를 재매칭합니다.",
                  },
                  {
                    title: "보존",
                    body: "마감된 공고도 분석·통계 목적으로 보존합니다. 개인정보는 보존하지 않습니다.",
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl border border-stone-200 bg-white p-6"
                  >
                    <h3 className="text-card-title">{item.title}</h3>
                    <p className="text-body mt-2 text-stone-600 keep-all">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-default bg-stone-50">
        <div className="container-default">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="text-overline mb-3 inline-block">
                Section 03
              </span>
              <h2 className="text-section-title">보안</h2>
            </div>
            <Card variant="default" padding="lg" className="md:col-span-8">
              <ul className="space-y-4 text-body text-stone-700">
                <li className="keep-all">
                  · 모든 통신은 TLS로 암호화합니다.
                </li>
                <li className="keep-all">
                  · 기업 식별 정보·연락처는 서비스 이용 목적 외에 사용하지
                  않습니다.
                </li>
                <li className="keep-all">
                  · 인증·접근 권한을 최소 권한 원칙(PoLP)으로 관리합니다.
                </li>
                <li className="keep-all">
                  · 보안 사고 대응 절차를 사내 문서화해 운용합니다.
                </li>
              </ul>
              <p className="text-caption mt-6 text-stone-500 keep-all">
                인증(ISMS-P, SOC2 등)은 운영 안정화 후 단계적으로 도입할
                계획입니다. 현재는 인증 보유 사실을 부풀려 표기하지 않습니다.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <PrinciplesBlock items={PRINCIPLES} />
        </div>
      </section>

      <section className="container-default pb-20 md:pb-28">
        <Card variant="default" padding="lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <span className="text-overline mb-3 inline-block">
                Section 05
              </span>
              <h2 className="text-card-title">관련 문서</h2>
              <p className="text-body mt-3 text-stone-600 keep-all">
                개인정보 처리 정책과 서비스 이용약관은 별도 페이지에서
                확인하실 수 있습니다.
              </p>
            </div>
            <div className="flex flex-col gap-2 md:items-end">
              <Link href="/privacy" className="link-styled text-sm font-semibold">
                개인정보처리방침 →
              </Link>
              <Link href="/terms" className="link-styled text-sm font-semibold">
                이용약관 →
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </>
  );
}
