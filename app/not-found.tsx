import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-hero container-default text-center">
      <p className="text-overline mb-4">404</p>
      <h1 className="text-page-title">페이지를 찾을 수 없습니다</h1>
      <p className="text-body-lg mt-6 text-stone-600">
        요청하신 페이지가 존재하지 않거나 이동되었습니다.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center rounded-md bg-synergy-600 px-6 text-base font-semibold text-white transition-colors hover:bg-synergy-700"
      >
        홈으로 돌아가기
      </Link>
    </section>
  );
}
