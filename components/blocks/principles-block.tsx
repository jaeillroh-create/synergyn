import { Check } from "lucide-react";

interface PrinciplesBlockProps {
  title?: string;
  description?: string;
  items: readonly string[];
}

export function PrinciplesBlock({
  title = "우리가 지키는 원칙",
  description,
  items,
}: PrinciplesBlockProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <span className="text-overline mb-3 inline-block">Principles</span>
        <h2 className="text-section-title">{title}</h2>
        {description ? (
          <p className="text-body mt-4 text-stone-600 keep-all">
            {description}
          </p>
        ) : null}
      </div>
      <ul className="grid gap-4 lg:col-span-8">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-4 rounded-xl border border-stone-200 bg-white p-6"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-synergy-50 text-synergy-600">
              <Check className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <p className="text-body text-stone-700 keep-all">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
