import { cn } from "@/lib/utils";

interface BrandNameProps {
  variant?: "korean" | "english";
  className?: string;
}

export function BrandName({ variant = "korean", className }: BrandNameProps) {
  if (variant === "english") {
    return (
      <span className={cn("brand-name-en", className)}>
        Synergy<span className="brand-accent">N</span>
      </span>
    );
  }

  return (
    <span className={cn("brand-name", className)}>
      시너지<span className="brand-accent">앤</span>
    </span>
  );
}
