import Link from "next/link";
import { BrandName } from "@/components/ui/brand-name";
import { LegalFooterInfo } from "@/components/blocks/legal-footer-info";
import { MISSION, NAV_LINKS, COMPANY } from "@/lib/constants";

const LEGAL_LINKS = [
  { href: "/privacy", label: "개인정보처리방침" },
  { href: "/terms", label: "이용약관" },
  { href: "/trust", label: "데이터·신뢰" },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-stone-50">
      <div className="container-default py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Link href="/" className="text-lg" aria-label="시너지앤 홈">
              <BrandName />
            </Link>
            <p className="text-body mt-4 max-w-md text-stone-600">
              {MISSION.short}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-overline mb-4">사이트</p>
            <ul className="space-y-2 text-sm text-stone-700">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-stone-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-overline mb-4">법적 안내</p>
            <ul className="space-y-2 text-sm text-stone-700">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-stone-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-200 pt-8">
          <LegalFooterInfo />
          <p className="text-legal mt-6 text-stone-500">
            © {new Date().getFullYear()} {COMPANY.nameFormal}. All rights
            reserved.
          </p>
        </div>
      </div>
      <div className="h-20 md:hidden" aria-hidden />
    </footer>
  );
}
