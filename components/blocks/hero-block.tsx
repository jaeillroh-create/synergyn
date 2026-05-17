import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { BrandName } from "@/components/ui/brand-name";
import { MISSION, SERVICE } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export function HeroBlock() {
  return (
    <section className="section-hero container-default">
      <span className="text-overline mb-4 inline-block">데이터 인프라</span>

      <h1 className="headline-mixed max-w-hero-text">
        공공 데이터의{" "}
        <span className="accent-color">{MISSION.accent}</span>를 줄입니다.
      </h1>

      <p className="text-body-lg mt-8 max-w-prose keep-all">
        <BrandName />은 250+ 출처의 지원사업 공고를 매일 자동 수집하고, AI가
        기업 조건에 맞는 공고만 골라 전달하는 서비스 지원매치를 만듭니다.
      </p>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <ButtonLink
          variant="primary"
          size="xl"
          href={SERVICE.url}
          external
          className="cta"
        >
          {COPY.cta.start}
          <ArrowRight className="cta-arrow h-5 w-5" />
        </ButtonLink>
        <ButtonLink variant="secondary" size="xl" href="/contact">
          {COPY.cta.primary}
        </ButtonLink>
      </div>
    </section>
  );
}
