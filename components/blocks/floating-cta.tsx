"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Phone } from "lucide-react";
import { COPY } from "@/lib/copy";
import { COMPANY } from "@/lib/constants";

const HIDDEN_PATHS = ["/privacy", "/terms"];

export function FloatingCTA() {
  const pathname = usePathname();
  if (HIDDEN_PATHS.includes(pathname)) return null;
  if (pathname === "/contact") return null;

  return (
    <>
      <div className="floating-cta-mobile">
        <Link
          href="/contact"
          className="flex h-12 flex-1 items-center justify-center rounded-md bg-synergy-600 text-base font-semibold text-white"
        >
          {COPY.cta.primary}
        </Link>
        <a
          href={`tel:${COMPANY.phone}`}
          className="flex h-12 w-12 items-center justify-center rounded-md bg-stone-100 text-stone-700"
          aria-label="유선 문의"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      <div className="floating-cta-desktop">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-synergy-600 px-6 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-synergy-700"
        >
          {COPY.cta.primary}
        </Link>
      </div>
    </>
  );
}
