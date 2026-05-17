import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type Variant =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "outline";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  neutral: "bg-stone-100 text-stone-700",
  primary: "bg-synergy-50 text-synergy-700 border border-synergy-200/50",
  success: "bg-success-bg text-success-fg",
  warning: "bg-warning-bg text-warning-fg",
  danger: "bg-danger-bg text-danger-fg",
  outline: "bg-transparent border border-stone-300 text-stone-700",
};

const sizeClass: Record<Size, string> = {
  sm: "h-5 px-2 text-2xs gap-1",
  md: "h-6 px-2.5 text-xs gap-1",
  lg: "h-7 px-3 text-sm gap-1.5",
};

interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: Variant;
  size?: Size;
}

export function Badge({
  variant = "neutral",
  size = "md",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold",
        variantClass[variant],
        sizeClass[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
