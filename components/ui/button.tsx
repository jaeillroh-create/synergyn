import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "link";
type Size = "sm" | "md" | "lg" | "xl";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-synergy-600 text-white hover:bg-synergy-700 active:bg-synergy-800",
  secondary:
    "bg-white text-stone-900 border border-stone-200 hover:bg-stone-50 hover:border-stone-300",
  ghost: "text-stone-700 hover:bg-stone-100 hover:text-stone-900",
  link: "text-synergy-600 hover:text-synergy-700 underline-offset-4 hover:underline",
};

const sizeClass: Record<Size, string> = {
  sm: "h-9 px-3 text-sm rounded-sm gap-1.5",
  md: "h-11 px-5 text-base rounded-md gap-2",
  lg: "h-12 px-6 text-base rounded-md gap-2",
  xl: "h-14 px-7 text-lg rounded-md gap-2.5",
};

const baseClass =
  "inline-flex items-center justify-center font-semibold transition-colors duration-fast disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        baseClass,
        variantClass[variant],
        sizeClass[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends Omit<ComponentPropsWithoutRef<"a">, "href"> {
  href: string;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  external?: boolean;
  children?: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  fullWidth,
  external,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    baseClass,
    variantClass[variant],
    sizeClass[size],
    fullWidth && "w-full",
    className,
  );

  if (external || /^https?:/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
