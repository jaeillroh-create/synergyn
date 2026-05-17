import { COMPANY, SERVICE } from "@/lib/constants";

export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.nameFormal,
    alternateName: [COMPANY.nameBrand, COMPANY.nameEn],
    url: COMPANY.url,
    logo: `${COMPANY.url}/logo.svg`,
    description:
      "시너지앤은 250+ 출처의 지원사업 공고를 매일 자동 수집하고, AI가 기업 맞춤 추천하는 서비스 지원매치를 만듭니다.",
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address,
      addressCountry: "KR",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: `+82-${COMPANY.phone}`,
        email: COMPANY.emailSupport,
        areaServed: "KR",
        availableLanguage: ["Korean"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: COMPANY.emailContact,
        areaServed: "KR",
        availableLanguage: ["Korean"],
      },
    ],
    sameAs: [SERVICE.url],
    foundingDate: COMPANY.founded,
    legalName: COMPANY.nameFormal,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
