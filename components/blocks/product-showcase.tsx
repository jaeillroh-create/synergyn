import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { COPY } from "@/lib/copy";

interface ProductShowcaseProps {
  badge?: string;
  title: string;
  subtitle?: string;
  description: ReactNode;
  imageUrl?: string;
  ctaLabel?: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function ProductShowcase({
  badge = "대표 서비스",
  title,
  subtitle,
  description,
  imageUrl = "/jiwonmatch-preview.svg",
  ctaLabel = COPY.cta.visitJiwonmatch,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: ProductShowcaseProps) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <div>
        <Badge variant="primary" size="lg">
          {badge}
        </Badge>
        <h3 className="text-page-title mt-5">
          {title}
          {subtitle ? (
            <span className="ml-2 text-2xl font-medium text-stone-500 md:text-3xl">
              {subtitle}
            </span>
          ) : null}
        </h3>
        <div className="text-body-lg mt-6 text-stone-600 keep-all">
          {description}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            variant="primary"
            size="lg"
            href={ctaHref}
            external
            className="cta"
          >
            {ctaLabel}
            <ArrowRight className="cta-arrow h-5 w-5" />
          </ButtonLink>
          {secondaryCtaLabel && secondaryCtaHref ? (
            <ButtonLink
              variant="secondary"
              size="lg"
              href={secondaryCtaHref}
            >
              {secondaryCtaLabel}
            </ButtonLink>
          ) : null}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-50">
        <Image
          src={imageUrl}
          alt={`${title} 화면 미리보기`}
          width={960}
          height={640}
          className="h-auto w-full"
          unoptimized
        />
      </div>
    </div>
  );
}
