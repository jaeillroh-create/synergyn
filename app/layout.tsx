import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingCTA } from "@/components/blocks/floating-cta";
import { OrganizationJsonLd } from "@/components/seo/organization-jsonld";
import { pretendard } from "./fonts";
import { COMPANY } from "@/lib/constants";
import { COPY } from "@/lib/copy";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    template: "%s | SynergyN",
    default: COPY.meta.home.title,
  },
  description: COPY.meta.home.description,
  openGraph: {
    type: "website",
    siteName: "SynergyN",
    locale: "ko_KR",
    url: COMPANY.url,
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="flex min-h-screen flex-col">
        <a href="#main-content" className="skip-link">
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingCTA />
        <OrganizationJsonLd />
        <Analytics />
      </body>
    </html>
  );
}
