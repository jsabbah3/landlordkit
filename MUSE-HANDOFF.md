# LandlordKit: content handoff for Muse (2026-12-22)

Full product and business context: `LANDLORDKIT-BRIEF.md`. This file is everything Muse needs to run content and distribution.

## Strategy (next 90 days)
The main channel is answering landlords' legal questions where they already ask them, with the statute cited and a link to the exact state page. SEO compounds in the background. Newsletter placements and one data study build backlinks. X builds brand presence. Product Hunt and paid ads are skipped for now.

**Target:** about 50 community visits a week by week 4 (GA4, `utm_medium=community`).

## Who does what
| Channel | Muse | Jake |
|---|---|---|
| **X** (brand account) | Posts and replies directly. Logs each one in `gtm/x-log.md` | Nothing |
| **Reddit / BiggerPockets** | Finds threads and drafts 3–5 answers a day into `gtm/community-queue.md` | Checks each figure, posts under his own account (~10 min/day), moves entries to `gtm/community-log.md` |
| **Newsletters** | Tracks `growth/newsletter-targets.md`. Drafts new pitches | Sends from Gmail (6 drafts already waiting) |
| **Blog / guides / data studies** | Drafts | Reviews, then the code agent publishes |

Muse never posts, comments or votes on Reddit or forums from any account. Those sites ban undisclosed automated posting, and the answers go out under Jake's name.

## Daily
- **X:** 1–2 posts, each built on one verified state rule and linking to its state page with `?utm_source=x&utm_medium=social`. Reply to landlord-law questions on X the same way: cite the figure, at most one link.
- **Community queue:** 3–5 drafts following `gtm/community-playbook.md`. Each opens with "Not a landlord myself. I build free tools for landlords and spend a lot of time in the statutes." Never imply landlord experience.

## Weekly (Fridays)
- Report to Jake: GA4 sessions by `utm_medium` (community, social), the top 3 threads or posts by clicks, and any repeated questions with no page yet (content gaps).
- If community visits are under the target, change the answer format or subreddit mix.

## Rule #1: only publish numbers from the data files
Every legal figure must come from `src/tools/<topic>/data.ts` (or the generated `/data/legal/*.json`), with its statute. If the state's page shows low confidence, or the rule isn't in the data, don't state it. Link the state page instead. Laws change mid-year: New Mexico changed its late-fee cap in 2025, and we showed the old number for months.

## Corrections: update any draft that uses the old figures
| Topic | Wrong (old) | Correct | Source |
|---|---|---|---|
| New Mexico late fee cap | 10% | **5%** of rent (since June 20, 2025) | N.M. Stat. § 47-8-15(D), SB 267 |
| Maryland deposit interest | 1.5% | **3.47% for 2026** (greater of 1.5% or 1-yr Treasury) | Md. Real Prop. § 8-203 |
| Rhode Island rent increase notice | 30 days | **60 days**; 120 for month-to-month tenants over 62 | R.I. Gen. Laws § 34-18-16.1 |
| Maryland rent increase notice | 30 days | **90 days** | Md. Real Prop. § 8-209 |
| Connecticut rent increase notice | 30 days | **45 days** | Conn. Gen. Stat. § 47a-4e |
| DC rent increase notice | 30 days | **60 days** | D.C. Code § 42-3509.04 |
| Maine rent increase notice | 30 days | **45 days**, 75 if the increase is 10% or more | 14 M.R.S. § 6015 |
| Connecticut deposit return | 30 days | **21 days** | Conn. Gen. Stat. § 47a-21 |
| South Dakota deposit return | old figure | **21 days** (2026 amendment) | S.D. Codified Laws § 43-32-24 |

## Safe, verified hooks for content
- **Most sites are out of date.** Common errors elsewhere: Maryland rent notice (90 days, not 30), Connecticut deposit return (21 days, not 30), New Mexico late fees (5%, not 10%).
- **Oregon:** maximum rent increase is 9.5% for 2026 and 10% for 2027. 90 days' notice, one increase per 12 months, none in the first year. Buildings under 15 years old are exempt from the cap but not from the notice.
- **New York:** 14 days to return a deposit, or the landlord loses the right to keep any of it. Rent-increase notice is 30/60/90 days depending on tenure, for increases of 5% or more.
- **Massachusetts:** 30 days to return a deposit. Penalty up to 3x the deposit plus fees.
- **Chicago:** rent-increase notice is 60 days for tenants of 6 months to 3 years, and 120 days for 3+ years. Late fees capped at $10 on the first $500 of rent plus 5% above that.
- **California:** 21 days to return a deposit. AB 2801 (2024) requires dated photos to back up repair or cleaning deductions. AB 414 (2025) allows an electronic refund by agreement.
- **Illinois:** a fee law took effect July 1, 2026 (Public Act 104-0479). It bans application fees over $50, renewal fees and maintenance-request fees. It does **not** cap late fees.
- **San Francisco:** deposit interest is 4.2% from March 2026 to February 2027.
- **Coverage:** all 51 jurisdictions were re-checked against statutes for deposit return and rent-increase notice in December 2026.

## Don't claim
- **Entry notice, termination notice, disclosures, habitability or rent-receipt rules.** These are unverified.
- **Deposit limits outside the 12 states in `security-deposit-limit/data.ts`.** The 50-state guide table marks the rest "Not yet verified".
- **Kentucky deposit return.** It's low confidence: the rule only applies where a locality adopted the standard landlord-tenant act.
- **Any year's rate before it's published.** Connecticut's 2027 rate comes out in December. Chicago's comes out in January.
- **Legal advice.** Always link the state page, which carries the disclaimer.

## New pages to link
- **Deposit-return state pages** (`/tools/security-deposit-return-tracker/<state>`): now have an at-a-glance table, a worked example with dates, and links to the same state's other tools.
- **Rent-increase state pages** (`/tools/rent-increase-notice-generator/<state>`): now have an at-a-glance table showing the notice tiers.
- **`/guides/security-deposit-laws-by-state`:** a new 50-state table showing deposit limit, return deadline, whether interest is owed, and the statute. It's the best link target for roundups and backlink pitches.
- **`/laws/<state>`:** every verified rule for that state on one page.

## Content assets already drafted (don't duplicate)
- **X:** 10 posts in `gtm/x-posts-batch-1.md`. Batch 1 (10 posts) is in `gtm/x-posts-batch-1.md`. Muse writes and posts everything after that directly.
- **Reddit:** `gtm/reddit-sideproject.md` (r/SideProject) and `gtm/reddit-posts.md` (r/Landlord value posts and comment answers).
- **Newsletters:** `growth/newsletter-targets.md` has targets and a send log. Six pitches are in Jake's Gmail drafts.
- **Other:** `growth/forum-answer-bank.md`, `growth/email-sequences.md`, `growth/haro-playbook.md`, `gtm/articles/` (data studies), `gtm/product-hunt.md`.

## Standing rules
- Tone: plain and specific, numbers over adjectives, always cite the statute.
- A recurring task re-checks all legal data every June 1 and December 1 and pushes fixes. Before reusing a figure from an older draft, check `data.ts`.
