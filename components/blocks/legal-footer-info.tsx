import { COMPANY } from "@/lib/constants";

export function LegalFooterInfo() {
  const items: Array<[string, string]> = [
    ["법인명", COMPANY.nameFormal],
    ["대표", COMPANY.ceo],
    ["사업자등록번호", COMPANY.businessNumber],
    ["통신판매업신고", COMPANY.ecommerceNumber],
    ["주소", COMPANY.address],
    ["유선", COMPANY.phone],
    ["문의", `${COMPANY.emailSupport} · ${COMPANY.emailContact}`],
  ];

  return (
    <dl className="text-legal grid grid-cols-1 gap-x-8 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([label, value]) => (
        <div key={label} className="flex gap-2">
          <dt className="shrink-0 text-stone-400">{label}</dt>
          <dd className="text-stone-600">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
