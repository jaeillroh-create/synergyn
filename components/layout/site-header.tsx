import Link from "next/link";
import { BrandName } from "@/components/ui/brand-name";
import { NAV_LINKS } from "@/lib/constants";
import { COPY } from "@/lib/copy";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-sticky border-b border-stone-200 bg-white/95 backdrop-blur-md">
      <div className="container-default flex h-16 items-center justify-between">
        <Link href="/" aria-label="시너지앤 홈" className="text-lg">
          <BrandName />
        </Link>

        <nav className="hidden items-center gap-8 text-base text-stone-700 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-stone-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden h-10 items-center rounded-md bg-synergy-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-synergy-700 md:inline-flex"
        >
          {COPY.cta.primary}
        </Link>
      </div>
    </header>
  );
}
