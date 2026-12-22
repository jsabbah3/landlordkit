import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { getDepositReturnRule } from "@/tools/security-deposit-return/data";
import { getRentIncreaseRule } from "@/tools/rent-increase-notice/data";
import { getLateFeeRule } from "@/tools/late-fee/data";
import { DEPOSIT_INTEREST } from "@/tools/security-deposit-interest/data";

/** Server-rendered links to the same state's pages in the other tools. */
export function StateToolLinks({
  code,
  slug,
  name,
  exclude,
}: {
  code: string;
  slug: string;
  name: string;
  exclude: string;
}) {
  const links = [
    getDepositReturnRule(code) && { base: "/tools/security-deposit-return-tracker", label: `${name} deposit return deadline` },
    getRentIncreaseRule(code) && { base: "/tools/rent-increase-notice-generator", label: `${name} rent increase notice` },
    getLateFeeRule(code) && { base: "/tools/late-fee-calculator", label: `${name} late fee limits` },
    DEPOSIT_INTEREST[code] && { base: "/tools/security-deposit-interest-calculator", label: `${name} deposit interest` },
  ]
    .filter((l): l is { base: string; label: string } => !!l && l.base !== exclude)
    .map((l) => ({ href: `${l.base}/${slug}`, label: l.label }));
  links.push({ href: `/laws/${slug}`, label: `All ${name} landlord laws` });
  return (
    <Section title={`More ${name} landlord tools`}>
      <div className="flex flex-wrap gap-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-brand-700 hover:bg-brand-50">
            {l.label}
          </Link>
        ))}
      </div>
    </Section>
  );
}
