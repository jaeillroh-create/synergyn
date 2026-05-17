export interface StatItem {
  value: string;
  unit?: string;
  label: string;
  caption?: string;
}

interface StatGridProps {
  items: StatItem[];
}

export function StatGrid({ items }: StatGridProps) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="bg-white p-6 md:p-8">
          <dt className="text-caption mb-2 text-stone-500">{item.label}</dt>
          <dd>
            <span
              className="text-4xl font-extrabold text-stone-900 md:text-5xl"
              style={{ letterSpacing: "-0.035em" }}
            >
              {item.value}
            </span>
            {item.unit ? (
              <span className="ml-1 text-lg font-semibold text-stone-600">
                {item.unit}
              </span>
            ) : null}
          </dd>
          {item.caption ? (
            <p className="text-caption mt-2 text-stone-500 keep-all">
              {item.caption}
            </p>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
