import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface FeatureCardsProps {
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
}

export function FeatureCards({ items, columns = 3 }: FeatureCardsProps) {
  const colsClass =
    columns === 4
      ? "md:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-3";

  return (
    <div className={`grid gap-6 ${colsClass}`}>
      {items.map(({ icon: Icon, title, description }) => (
        <Card key={title} variant="default" padding="lg">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-synergy-50 text-synergy-600">
            <Icon className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h3 className="text-card-title">{title}</h3>
          <p className="text-body mt-3 text-stone-600 keep-all">{description}</p>
        </Card>
      ))}
    </div>
  );
}
