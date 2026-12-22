# Community Answer Playbook (for Muse)

The goal is to answer landlords' legal questions where they already ask them: a full answer, with the statute cited, and one link to the matching state page. This is the main traction channel for the next 90 days.

## Daily routine (~20 min, 3–5 answers)
1. Run the searches below. Only pick threads from the last 7 days that don't already have a correct, complete answer.
2. Look up the answer in `src/tools/<topic>/data.ts`. **Only use figures from there.** Read the confidence and the `lastVerified` date first.
3. Write the answer using the template. Post it.
4. Log it in `gtm/community-log.md` (date, platform, thread URL, state/topic, link used).

## Where to post
| Place | Rules |
|---|---|
| r/Landlord | Answers that help on their own are fine. No standalone promo posts. Read the sidebar rules every month. |
| r/realestateinvesting, r/RealEstate | Same approach. Link only when it's directly relevant. |
| BiggerPockets forums (Landlording & Rental Properties) | Links are often stripped from new accounts. Build up about 10 link-free answers first. |
| r/Tenant, r/legaladvice | **Don't link.** Answering is fine, but they're tenant- and lawyer-focused, so links read as spam. |

## Searches
- `security deposit [state] days`, `deposit not returned`, `withhold deposit`
- `rent increase notice`, `how much notice raise rent [state]`
- `late fee legal`, `max late fee [state]`, `grace period rent`
- `interest on security deposit`
- Then the same searches with no state named. Ask which state they're in, or answer for the state shown in their profile or post.

## Answer template
```
Short answer: In [State], [rule in one sentence, with the number].

Detail: [1–3 sentences: what triggers it, the exceptions, the penalty if they get it wrong].
Source: [statute cite, e.g. Cal. Civ. Code § 1950.5(g)].

[One sentence of practical advice relevant to their situation.]

I built a free calculator for this with the statute linked if it helps: https://getlandlordkit.com/tools/<tool-slug>/<state-slug>?utm_source=<reddit|bp>&utm_medium=community&utm_campaign=answers

Not legal advice. Check your local rules too; some cities add stricter ones.
```
- The answer has to be complete without the link. If deleting the link would make the answer worse, rewrite it.
- When relevant, put the disclosure in first person ("I built"). Never pose as a neutral third party.
- At most one link per answer. Skip the link entirely in about 1 of every 3 answers, to build account credibility.

## Tool slugs
- Deposit return deadline: `security-deposit-return-tracker`
- Deposit interest: `security-deposit-interest-calculator`
- Late fee: `late-fee-calculator`
- Rent increase notice: `rent-increase-notice-generator`
- 50-state deposit overview: `/guides/security-deposit-laws-by-state`
- State slugs are lowercase and hyphenated (`new-york`, `district-of-columbia`). Open the URL before posting to confirm it returns 200.

## Hard rules
- **Confidence gate:** for `high` data, state it plainly. For `medium`, write "generally" and point to the statute. For `low` or missing data, don't answer with a number. Say what the law says it depends on, or skip the thread.
- Never answer questions about evictions, entry notice, termination notice, habitability or discrimination with figures. That data isn't verified.
- City rules (NYC, SF, LA, Chicago, Portland and others) can override state law. Flag that whenever the poster is in a big city.
- No arguing. If someone corrects you, check `data.ts` and the statute. If they're right, thank them, edit your answer, and tell Jake so the data gets fixed.
- Don't answer the same person's follow-up with another link.
- Never DM people with links.

## Weekly (Fridays)
- In GA4, pull sessions with `utm_medium=community`. Report the top 3 threads by clicks to Jake.
- Look for repeated questions. Three or more on a topic without a page means a content gap; flag it to Jake.
- Target: about 50 community visits a week by week 4. Below that, change the answer format or subreddit mix before posting more.
