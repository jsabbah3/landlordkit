import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DepositReturnTool } from "@/components/tools/DepositReturnTool";
import { FaqList } from "@/components/Faq";
import { Callout } from "@/components/ui/Callout";
import { StatuteCitation } from "@/components/StatuteCitation";
import { JsonLd } from "@/components/seo/JsonLd";
import { softwareAppLd, faqLd, breadcrumbLd } from "@/lib/seo";
import { getStateBySlug, getStateByCode } from "@/lib/states";
import { getDepositReturnRule, depositReturnStateCodes } from "@/tools/security-deposit-return/data";
import { buildSummary, buildFaqs, buildExtraFaqs } from "@/tools/security-deposit-return/content";
import { computeDepositReturn } from "@/tools/security-deposit-return/calc";
import { DEPOSIT_LIMIT } from "@/tools/security-deposit-limit/data";
import { DEPOSIT_INTEREST } from "@/tools/security-deposit-interest/data";
import { getLateFeeRule } from "@/tools/late-fee/data";
import { getRentIncreaseRule } from "@/tools/rent-increase-notice/data";

const BASE = "/tools/security-deposit-return-tracker";

export function generateStaticParams() {
  return depositReturnStateCodes().map((code) => ({ state: getStateByCode(code)!.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state: slug } = await params;
  const state = getStateBySlug(slug);
  const rule = state && getDepositReturnRule(state.code);
  if (!state || !rule) return {};
  const low = rule.cite.confidence === "low";
  return {
    // Low-confidence: no number in the title, noindex until statute-verified.
    title: low
      ? `Security Deposit Return Tracker — ${state.name}`
      : `${state.name} Security Deposit Return Deadline Calculator (${rule.deadlineDays} Days)`,
    description: low
      ? `How long does a landlord have to return a security deposit in ${state.name}? See the rule, itemize deductions, and download a statement. Free.`
      : `${state.name} landlords have ${rule.deadlineDays} days to return a security deposit (${rule.cite.statute}). Free deadline calculator + itemized statement PDF. No signup.`,
    alternates: { canonical: `${BASE}/${slug}` },
    ...(low ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function Page({ params }: { params: Promise<{ state: string }> }) {
  const { state: slug } = await params;
  const state = getStateBySlug(slug);
  const rule = state && getDepositReturnRule(state.code);
  if (!state || !rule) notFound();

  const summary = buildSummary(state, rule);
  const limit = DEPOSIT_LIMIT[state.code];
  const interest = DEPOSIT_INTEREST[state.code];
  const faqs = [
    ...buildFaqs(state, rule),
    ...buildExtraFaqs(state, rule, { limitSummary: limit?.summary, interestRequired: !!interest && interest.required !== "no" }),
  ];
  const ex = computeDepositReturn({
    deposit: 2000,
    deductions: [{ description: "Carpet cleaning", amount: 250 }, { description: "Wall repair", amount: 100 }],
    moveOutISO: "2027-01-31",
    rule,
  });
  const fmtDate = (d: Date | null) =>
    d ? d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "";
  const siblings = [
    getRentIncreaseRule(state.code) && { href: `/tools/rent-increase-notice-generator/${slug}`, label: `${state.name} rent increase notice` },
    getLateFeeRule(state.code) && { href: `/tools/late-fee-calculator/${slug}`, label: `${state.name} late fee limits` },
    interest && { href: `/tools/security-deposit-interest-calculator/${slug}`, label: `${state.name} deposit interest` },
    { href: `/laws/${slug}`, label: `All ${state.name} landlord laws` },
  ].filter(Boolean) as { href: string; label: string }[];
  const path = `${BASE}/${slug}`;
  const others = depositReturnStateCodes().filter((c) => c !== state.code).map((c) => getStateByCode(c)!);

  return (
    <Container className="py-8">
      <JsonLd
        data={[
          softwareAppLd({ name: `Security Deposit Return Tracker — ${state.name}`, description: `Deposit return deadline and itemized statement for ${state.name}.`, path }),
          faqLd(faqs),
          breadcrumbLd([{ name: "Tools", path: "/tools" }, { name: "Deposit Return", path: BASE }, { name: state.name, path }]),
        ]}
      />
      <Breadcrumbs crumbs={[{ name: "Tools", path: "/tools" }, { name: "Deposit Return", path: BASE }, { name: state.name, path }]} />
      <header className="mt-4 mb-8 max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">{state.name} Security Deposit Return Deadline</h1>
        <p className="mt-3 text-lg text-ink/70">{summary}</p>
      </header>

      <DepositReturnTool lockedStateCode={state.code} />

      <Section title={`${state.name} deposit return rules`}>
        <div className="max-w-2xl space-y-4 text-ink/75">
          <p>{summary}</p>
          {rule.penalty && <Callout tone="warning" title="Penalty for non-compliance">{rule.penalty}</Callout>}
          <StatuteCitation cite={rule.cite} />
        </div>
      </Section>

      <Section title={`${state.name} at a glance`}>
        <div className="max-w-2xl overflow-x-auto">
          <table className="w-full text-left text-sm text-ink/80">
            <tbody className="divide-y divide-line">
              <tr><th className="py-2 pr-4 font-medium text-ink">Return deadline</th><td className="py-2">{rule.deadlineDays} days{rule.deadlineDaysIfDeducting != null && rule.deadlineDaysIfDeducting !== rule.deadlineDays ? ` (${rule.deadlineDaysIfDeducting} if deducting)` : ""}</td></tr>
              <tr><th className="py-2 pr-4 font-medium text-ink">Itemized statement</th><td className="py-2">{rule.itemization ? "Required" : "Not strictly required (recommended)"}</td></tr>
              {limit && <tr><th className="py-2 pr-4 font-medium text-ink">Deposit limit</th><td className="py-2">{limit.summary}</td></tr>}
              <tr><th className="py-2 pr-4 font-medium text-ink">Interest required</th><td className="py-2">{interest && interest.required !== "no" ? <Link className="text-brand-700 underline" href={`/tools/security-deposit-interest-calculator/${slug}`}>Yes, see the rule</Link> : "No statewide requirement"}</td></tr>
              {rule.penalty && <tr><th className="py-2 pr-4 font-medium text-ink">Penalty / notes</th><td className="py-2">{rule.penalty}</td></tr>}
              <tr><th className="py-2 pr-4 font-medium text-ink">Statute</th><td className="py-2">{rule.cite.statute}</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Worked example">
        <div className="max-w-2xl space-y-3 text-ink/75">
          <p>
            A tenant in {state.name} with a $2,000 deposit moves out on January 31, 2027. You deduct $250 for carpet cleaning and $100 for wall repair.
          </p>
          <p>
            You owe the tenant <strong>${ex.amountToReturn.toLocaleString("en-US")}</strong> plus an itemized statement of the $
            {ex.totalDeductions.toLocaleString("en-US")} in deductions, due within {ex.deadlineDays} days: by{" "}
            <strong>{fmtDate(ex.deadlineDate)}</strong>. Send it to the tenant&apos;s forwarding address and keep proof of delivery.
          </p>
          <p className="text-sm text-ink/60">Assumes the clock starts at move-out. Check the trigger rule for {state.name} in the notes above.</p>
        </div>
      </Section>

      <Section title={`More ${state.name} landlord tools`}>
        <div className="flex flex-wrap gap-2">
          {siblings.map((s) => (
            <Link key={s.href} href={s.href} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-brand-700 hover:bg-brand-50">{s.label}</Link>
          ))}
        </div>
      </Section>

      <Section title={`${state.name} deposit return FAQ`}>
        <FaqList faqs={faqs} />
      </Section>

      <Section title="Other states">
        <div className="flex flex-wrap gap-2">
          {others.map((s) => (
            <Link key={s.code} href={`${BASE}/${s.slug}`} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-brand-700 hover:bg-brand-50">{s.name}</Link>
          ))}
        </div>
      </Section>
    </Container>
  );
}
