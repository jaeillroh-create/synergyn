import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/heading";
import { BrandName } from "@/components/ui/brand-name";
import { COMPANY } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: COPY.meta.privacy.title,
  description: COPY.meta.privacy.description,
};

const SECTIONS: Array<{ title: string; body: React.ReactNode }> = [
  {
    title: "1. 수집하는 개인정보 항목",
    body: (
      <>
        <p>
          <BrandName />(이하 &ldquo;회사&rdquo;)은 코퍼레이트
          웹사이트(synergyn.kr) 이용 과정에서 다음의 개인정보를 수집할 수
          있습니다.
        </p>
        <ul>
          <li>문의 메일 송수신 시: 이메일 주소, 회사명, 문의 내용</li>
          <li>자동 수집: 접속 IP, 쿠키, 접속 로그, 브라우저 정보</li>
        </ul>
      </>
    ),
  },
  {
    title: "2. 개인정보의 수집 및 이용 목적",
    body: (
      <ul>
        <li>도입·제휴 문의에 대한 답변 회신</li>
        <li>서비스 이용 통계 분석 및 품질 개선</li>
        <li>관련 법령 준수</li>
      </ul>
    ),
  },
  {
    title: "3. 개인정보의 보유 및 이용 기간",
    body: (
      <>
        <p>
          회사는 원칙적으로 개인정보의 수집·이용 목적이 달성된 후에는 해당
          정보를 지체 없이 파기합니다. 단, 관련 법령의 규정에 의해 보존할
          필요가 있는 경우 해당 기간 동안 안전하게 보관합니다.
        </p>
      </>
    ),
  },
  {
    title: "4. 개인정보의 제3자 제공",
    body: (
      <p>
        회사는 이용자의 개인정보를 본 처리방침의 &ldquo;개인정보의 수집 및
        이용 목적&rdquo;에서 명시한 범위 내에서 사용하며, 이용자의 사전 동의
        없이는 동 범위를 초과하여 이용하거나 원칙적으로 외부에 공개하지
        않습니다.
      </p>
    ),
  },
  {
    title: "5. 이용자의 권리",
    body: (
      <p>
        이용자는 언제든지 자신의 개인정보를 조회·수정·삭제하거나 처리 정지를
        요청할 수 있습니다. 관련 문의는 아래 책임자에게 연락해 주십시오.
      </p>
    ),
  },
  {
    title: "6. 쿠키의 운용",
    body: (
      <p>
        회사 웹사이트는 서비스 분석을 위해 Vercel Analytics 등 익명화된 분석
        도구를 사용할 수 있습니다. 이용자는 브라우저 설정을 통해 쿠키 저장을
        거부할 수 있습니다.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="개인정보처리방침"
        description="시너지앤의 개인정보 수집·이용·보관·파기 정책을 안내합니다."
      />

      <section className="container-narrow pb-20 md:pb-28">
        <div className="space-y-12">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="text-card-title mb-4">{section.title}</h2>
              <div className="text-body space-y-3 text-stone-700 keep-all [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {section.body}
              </div>
            </div>
          ))}

          <div className="rounded-xl border border-stone-200 bg-stone-50 p-6">
            <h2 className="text-card-title mb-4">개인정보 보호책임자</h2>
            <dl className="text-body space-y-1.5 text-stone-700">
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 text-stone-500">성명</dt>
                <dd>{COMPANY.ceo} (대표이사)</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 text-stone-500">이메일</dt>
                <dd>{COMPANY.emailContact}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 text-stone-500">유선</dt>
                <dd>{COMPANY.phone}</dd>
              </div>
            </dl>
          </div>

          <p className="text-caption text-stone-500">
            본 방침은 {COMPANY.founded}년 시행 후 변경 사항이 발생할 경우
            본 페이지를 통해 공지합니다.
          </p>
        </div>
      </section>
    </>
  );
}
