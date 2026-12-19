# r/SideProject post (drafted 2026-12-19)

Post from your personal account, not a brand account. Reply to every comment in the first 2–3 hours.
Best time: weekday morning US Eastern.

---

**Title:** I built free landlord tools where every legal rule cites the actual statute, because most sites I checked were wrong

**Body:**

I'm a full-time sales guy and new dad. LandlordKit is my side project, built a few hours a week.

**The problem:** small landlords (1–10 units) look up things like "how much notice do I need to raise rent in Maryland" and get answers from sites that are years out of date. When I checked, several still said 30 days for Maryland. It's 90. Connecticut's deposit deadline is listed as 30 days in places; it's 21. Getting these wrong can cost a landlord 2–3x the deposit in penalties.

**What I built:** getlandlordkit.com

- Rent increase notice generator that computes the earliest legal effective date for your state
- Security deposit return tracker (deadline + itemized statement)
- Deposit interest, late fee caps, prorated rent, cash flow
- Rent receipts and lease renewal letters as PDFs

Every state rule links to its statute and shows when it was last verified, with a confidence level. Everything is free, with no signup. There's an optional $12/mo tier for saved details, batch receipts, and unbranded PDFs.

**Stack:** Next.js 16, everything runs client-side (PDFs are generated in the browser with pdf-lib), Supabase + Stripe for the paid tier, Vercel. Running cost is under $20/month.

**The hard part wasn't the code.** It was the legal data: 51 jurisdictions × 9 topics. I re-checked deposit-return and rent-increase rules for every state against the statutes this month and found a dozen-plus errors I'd inherited from secondary sources.

Would love feedback on:
1. Is it obvious what the site does within 5 seconds?
2. Any tool you'd expect that's missing?
3. If you're a landlord: anything wrong for your state?
