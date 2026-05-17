import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { COMPANY } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: COPY.meta.contact.title,
  description: COPY.meta.contact.description,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="문의"
        description={COPY.meta.contact.description}
      />

      <section className="container-default pb-16 md:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <Card variant="default" padding="lg">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-synergy-50 text-synergy-600">
              <Mail className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <h2 className="text-card-title">이메일</h2>
            <p className="text-body mt-3 text-stone-600 keep-all">
              문의 내용을 메일로 보내주시면 영업일 기준 1~2일 안에 회신드립니다.
            </p>
            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-stone-700">도입 문의</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${COMPANY.emailContact}`}
                    className="link-styled font-semibold"
                  >
                    {COMPANY.emailContact}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-stone-700">일반 문의</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${COMPANY.emailSupport}`}
                    className="link-styled font-semibold"
                  >
                    {COMPANY.emailSupport}
                  </a>
                </dd>
              </div>
            </dl>
          </Card>

          <Card variant="default" padding="lg">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-synergy-50 text-synergy-600">
              <Phone className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <h2 className="text-card-title">유선</h2>
            <p className="text-body mt-3 text-stone-600 keep-all">
              영업일 09:00–18:00 사이에 응대드립니다.
            </p>
            <p className="mt-6">
              <a
                href={`tel:${COMPANY.phone}`}
                className="text-3xl font-bold text-stone-900 tracking-tight"
              >
                {COMPANY.phone}
              </a>
            </p>
          </Card>
        </div>

        <Card variant="default" padding="lg" className="mt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-synergy-50 text-synergy-600">
              <MapPin className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-card-title">방문 안내</h2>
              <p className="text-body mt-3 text-stone-700">
                {COMPANY.address}
              </p>
              <p className="text-caption mt-2 text-stone-500 keep-all">
                방문 전 반드시 사전 협의를 부탁드립니다.
              </p>
            </div>
          </div>
        </Card>
      </section>
    </>
  );
}
