import { MISSION } from "@/lib/constants";

export default function HomePage() {
  return (
    <section className="section-hero container-default">
      <h1 className="headline-mixed max-w-hero-text">
        공공 데이터의{" "}
        <span className="accent-color">{MISSION.accent}</span>를 줄입니다.
      </h1>
      <p className="text-body-lg mt-8 max-w-prose keep-all">
        Sprint 1 셋업 완료. 다음 Sprint에서 UI를 확장합니다.
      </p>
    </section>
  );
}
