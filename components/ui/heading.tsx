import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className="text-overline mb-3 inline-block">{eyebrow}</span>
      ) : null}
      <h2 className="text-section-title">{title}</h2>
      {description ? (
        <p className="text-body-lg mt-4 text-stone-600 keep-all">
          {description}
        </p>
      ) : null}
    </div>
  );
}

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("container-default py-16 md:py-24", className)}>
      {eyebrow ? (
        <span className="text-overline mb-4 inline-block">{eyebrow}</span>
      ) : null}
      <h1 className="text-page-title max-w-3xl">{title}</h1>
      {description ? (
        <p className="text-body-lg mt-6 max-w-2xl text-stone-600 keep-all">
          {description}
        </p>
      ) : null}
    </div>
  );
}
