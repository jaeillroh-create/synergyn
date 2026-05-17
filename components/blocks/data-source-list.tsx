import { METRICS, DATA_SOURCES } from "@/lib/constants";

export function DataSourceList() {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 md:grid-cols-2">
      {DATA_SOURCES.map((group) => (
        <div key={group.category} className="bg-white p-6 md:p-8">
          <p className="text-overline mb-4">{group.category}</p>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="inline-flex items-center rounded-full bg-stone-100 px-3 py-1.5 text-sm text-stone-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="bg-synergy-50 p-6 md:col-span-2 md:p-8">
        <p className="text-overline mb-3 text-synergy-700">+ 추가 출처</p>
        <p className="text-card-title text-synergy-900">
          위 19개 기관을 포함해 총{" "}
          <span className="font-black">{METRICS.totalSources} 출처</span>를
          매일 자동 수집합니다.
        </p>
        <p className="text-body mt-3 text-synergy-900/80 keep-all">
          정부·민간·지자체에 걸쳐 지원사업 정보를 가진 사이트를 지속적으로
          추가하고 있습니다.
        </p>
      </div>
    </div>
  );
}
