import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "elevated" | "accent" | "inverse" | "interactive";
type Padding = "none" | "sm" | "md" | "lg" | "xl";

const variantClass: Record<Variant, string> = {
  default: "bg-white border border-stone-200",
  elevated:
    "bg-white border border-stone-200 shadow-sm hover:shadow-md transition-shadow",
  accent: "bg-synergy-50 border border-synergy-200",
  inverse: "bg-stone-900 text-white border-0",
  interactive: "card-interactive cursor-pointer",
};

const paddingClass: Record<Padding, string> = {
  none: "",
  sm: "p-4 md:p-5",
  md: "p-6 md:p-8",
  lg: "p-8 md:p-10",
  xl: "p-10 md:p-12",
};

interface CardProps extends ComponentPropsWithoutRef<"div"> {
  variant?: Variant;
  padding?: Padding;
}

export function Card({
  variant = "default",
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden",
        variantClass[variant],
        paddingClass[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
