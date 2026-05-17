import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: "narrow" | "default" | "wide";
}

export function Container({
  width = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  const widthClass =
    width === "narrow"
      ? "container-narrow"
      : width === "wide"
        ? "container-wide"
        : "container-default";

  return (
    <div className={cn(widthClass, className)} {...props}>
      {children}
    </div>
  );
}
