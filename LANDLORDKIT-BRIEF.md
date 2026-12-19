# LandlordKit — full brief (as of 2026-12-19)

## What it is
**getlandlordkit.com**: free, statute-cited legal and financial tools for independent US landlords (people who own 1–10 units and manage them themselves, roughly 10M Americans).

**Wedge:** competitors (template sites, landlord-software blogs, generic legal sites) are often out of date or uncited. On LandlordKit, every state rule links to its statute, shows a last-verified date, and carries a confidence level (high/medium/low). The calculations model real statutory nuance: notice tiers, holding periods, exemptions.

Examples of errors still common elsewhere:
- Maryland's rent-increase notice is 90 days, not 30.
- Connecticut's deposit return deadline is 21 days, not 30.
- DC needs 60 days' notice for a rent increase; Maine needs 45, or 75 for increases of 10% or more.

## Business model
- All tools are **free forever, with no signup and no paywall** in front of a tool.
- **Pro: $12/month or $99/year.** Includes saved landlord and property details, batch rent receipts, PDFs without the LandlordKit footer, and cloud-sync for the compliance calendar.
- Stripe is **live**. Checkout, the webhook, and Pro status in Supabase have been verified end to end.
- Display ads only much later (at around 20k sessions/month).
- Operating budget cap: **under $20/month**.
- Revenue target: $1k/month, about 80 Pro subscribers. Current goal: **first paying customer**.

## Founder
- Solo founder.
- Full-time job plus a newborn, so roughly 4–8 hours a week on this, often less.
- Handles accounts and keys, legal sign-off, and anything posted publicly or sent to people himself. AI tools draft; he sends.

## Product: tools live
| Tool | Path |
|---|---|
| Rent increase notice generator | /tools/rent-increase-notice-generator/[state] |
| Security deposit return tracker | /tools/security-deposit-return-tracker/[state] |
| Security deposit interest calculator (states and cities that require interest) | /tools/security-deposit-interest-calculator |
| Late fee calculator (state caps) | /tools/late-fee-calculator |
| Prorated rent calculator | /tools/prorated-rent-calculator |
| Rental cash flow calculator | /tools/rental-cash-flow-calculator |
| Rent receipt generator (+ batch version for Pro) | /tools/rent-receipt-generator |
| Lease renewal letter generator | /tools/lease-renewal-letter-generator |
| Compliance calendar (recurring deadlines, .ics export) | /tools/compliance-calendar |

Other pages and content:
- About 200 programmatic state pages.
- A /laws/[state] hub that shows only high- and medium-confidence rules.
- 12 published guides.
- A free landlord tax-prep checklist PDF, used as a lead magnet.
- Every free PDF carries a "Made with LandlordKit" footer; Pro removes it.

## Legal data status
- **Deposit return:** all 51 jurisdictions re-verified against statutes on 2026-12-15. Only Kentucky stays low confidence, because the rule applies only in localities that adopted the standard landlord-tenant act.
- **Rent-increase notice:** all 51 re-verified on 2026-12-15, none low confidence. Many states have no statute specific to rent increases. There, the tool uses 30 days, matching the notice needed to end a month-to-month tenancy, which is at or above every legal minimum found.
- **Deposit interest and late-fee caps:** verified high confidence earlier.
- **Entry notice, termination notice, disclosures, habitability, receipt rules:** unverified, and not shown as fact.
- **Overall:** 115 of 561 fields are high confidence.
- **Still open:** the Terms, Privacy, and Disclaimer pages need a lawyer's review before a big launch. They still lack a refund policy, governing law, and a liability cap.

## Tech
- Next.js 16 (App Router), React 19, Tailwind v4, TypeScript.
- All tool logic and PDF generation run in the browser (pdf-lib).
- Supabase handles magic-link login and the profiles and subscribers tables. Stripe handles payments. Hosted on Vercel; every push to main goes live.
- Legal data lives in `src/tools/<topic>/data.ts`. `npm run build:legal` generates `/data/legal/*.json` and `LEGAL-REVIEW.md`.
- Before every push: `npm run lint`, `npx vitest run` (80 tests), `npm run build`.
- Analytics through GA4/Plausible via `track()`. It isn't collecting anything until `NEXT_PUBLIC_GA_ID` (or the Plausible domain) is set.

## Go-to-market: where things stand
**Strategy:** programmatic SEO on "[rule] + [state]" searches, free tools that spread through shared PDFs and result links, and outreach to people who already reach landlords.

Done:
- **SEO:** Google Search Console verified, sitemap submitted, and city deposit-interest pages for SF, LA, Berkeley, and Chicago.
- **Newsletters** (`growth/newsletter-targets.md`): Gmail drafts, not yet sent, to Mr. Landlord, The Lazy Landlord (Erin Spradlin), Income Care Unit, and Everything House Hacking. Coach Carson and Tenant Newsletter have no email address, so pitches go through a contact form or a reply to an issue. Pitch style: why it exists, what it does, a free Pro offer, and no ask.
- **Associations and partners** (`growth/icp-and-partner-outreach.md`, `growth/outreach-crm.md`): landlord associations (for example the DC Landlord Association and MassLandlords), landlord-software blogs, and podcasts.
- **Reddit:**
  - r/SideProject post drafted (`gtm/reddit-sideproject.md`).
  - Plan for r/Landlord: a useful post with no pitch, plus answering questions with links to state pages (`gtm/reddit-posts.md`, `growth/forum-answer-bank.md`).
  - Landlord subs mostly ban self-promotion.
- **X:** the account isn't created yet. Handle options: @landlordkit, @getlandlordkit, @landlordkitapp. The bio and profile images are ready (`brand/x/`), and 10 posts are drafted (`gtm/x-posts-batch-1.md`), each one a state rule linking to its state page.
- **Other assets:**
  - Product Hunt kit (`gtm/product-hunt.md`).
  - List of directories to submit to (`gtm/directories.md`).
  - Email sequences (`growth/email-sequences.md`).
  - PR playbook for answering journalist requests (`growth/haro-playbook.md`).
  - Data-study articles (`gtm/articles/`).

## Ground rules
1. Never state a legal value that hasn't been checked against the statute. Never mark something high confidence without reading the statute.
2. Promote a tool only once its legal data is high or medium confidence.
3. No paywall in front of a free tool. Offer the upgrade only after the tool has done its job.
4. Every legal page carries a "not legal advice" disclaimer.
5. Outreach and posts are drafts. The founder sends and posts himself.
6. Never paste API keys or credentials anywhere.
7. Keep costs under $20/month, and no new paid services without approval.

## Brand
- Colors: dark green #1f6149 (deep #122f26), off-white #fbfaf7, amber accent #f4b740, ink #14201c.
- Serif headlines (Georgia).
- Logo: a white "L" on a green rounded square.
- Tone: plain, specific, numbers over adjectives, cite the source.
