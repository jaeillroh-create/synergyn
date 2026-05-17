import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

interface CtaConfig {
  label: string;
  href: string;
  external?: boolean;
}

interface CtaBlockProps {
  title: ReactNode;
  description?: ReactNode;
  primaryCta: CtaConfig;
  secondaryCta?: CtaConfig;
}

export function CtaBlock({
  title,
  description,
  primaryCta,
  secondaryCta,
}: CtaBlockProps) {
  return (
    <section className="section-default container-default">
      <div className="rounded-3xl bg-stone-900 px-6 py-16 text-center text-white md:px-16 md:py-20">
        <h2 className="text-section-title text-white">{title}</h2>
        {description ? (
          <p className="text-body-lg mx-auto mt-5 max-w-2xl text-stone-300 keep-all">
            {description}
          </p>
        ) : null}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink
            variant="primary"
            size="lg"
            href={primaryCta.href}
            external={primaryCta.external}
            className="cta"
          >
            {primaryCta.label}
            <ArrowRight className="cta-arrow h-5 w-5" />
          </ButtonLink>
          {secondaryCta ? (
            <ButtonLink
              variant="secondary"
              size="lg"
              href={secondaryCta.href}
              external={secondaryCta.external}
              className="border-stone-700 bg-stone-800 text-white hover:border-stone-600 hover:bg-stone-700"
            >
              {secondaryCta.label}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
