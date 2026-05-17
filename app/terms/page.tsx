import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/heading";
import { BrandName } from "@/components/ui/brand-name";
import { COMPANY } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: COPY.meta.terms.title,
  description: COPY.meta.terms.description,
};

const SECTIONS: Array<{ title: string; body: React.ReactNode }> = [
  {
    title: "제1조 (목적)",
    body: (
      <p>
        본 약관은 주식회사 <BrandName />(이하 &ldquo;회사&rdquo;)이 운영하는
        코퍼레이트 웹사이트(synergyn.kr) 및 관련 서비스의 이용에 관한 제반
        사항을 규정함을 목적으로 합니다.
      </p>
    ),
  },
  {
    title: "제2조 (용어의 정의)",
    body: (
      <ul>
        <li>&ldquo;웹사이트&rdquo;: 회사가 운영하는 synergyn.kr 도메인 사이트</li>
        <li>
          &ldquo;이용자&rdquo;: 본 웹사이트에 접속해 본 약관에 따라 회사가
          제공하는 정보를 이용하는 자
        </li>
      </ul>
    ),
  },
  {
    title: "제3조 (약관의 게시 및 변경)",
    body: (
      <p>
        회사는 본 약관의 내용을 이용자가 쉽게 확인할 수 있도록 웹사이트
        초기 화면 또는 별도 페이지에 게시합니다. 회사는 관련 법령에 위배되지
        않는 범위에서 약관을 개정할 수 있으며, 개정 시 적용일자를 명시해
        사전에 공지합니다.
      </p>
    ),
  },
  {
    title: "제4조 (제공 서비스)",
    body: (
      <ul>
        <li>회사·서비스 정보 제공</li>
        <li>도입·제휴 문의 접수</li>
        <li>자회사 서비스 안내 및 외부 링크 제공</li>
      </ul>
    ),
  },
  {
    title: "제5조 (지식재산권)",
    body: (
      <p>
        웹사이트에 게시된 모든 콘텐츠(텍스트·이미지·로고·디자인 등)에 대한
        저작권 및 기타 지식재산권은 회사에 귀속됩니다. 이용자는 회사의 사전
        서면 동의 없이 영리 목적으로 복제·배포·전송할 수 없습니다.
      </p>
    ),
  },
  {
    title: "제6조 (책임의 제한)",
    body: (
      <p>
        회사는 천재지변, 전쟁, 통신 장애 등 불가항력 사유로 인한 서비스
        중단에 대해 책임을 지지 않습니다. 외부 링크된 자회사·파트너 서비스의
        장애에 대해서는 해당 운영자가 책임을 부담합니다.
      </p>
    ),
  },
  {
    title: "제7조 (준거법 및 관할)",
    body: (
      <p>
        본 약관은 대한민국 법령에 따라 해석되며, 본 약관 및 서비스 이용으로
        발생한 분쟁은 회사의 본점 소재지 관할 법원을 합의 관할로 합니다.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="이용약관"
        description="시너지앤 웹사이트(synergyn.kr) 이용약관입니다."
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

          <p className="text-caption text-stone-500">
            본 약관은 {COMPANY.founded}년부터 시행됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
