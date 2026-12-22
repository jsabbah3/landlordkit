import type { LegalProvenance } from "@/lib/legal";

/* ============================================================================
 * RENT INCREASE NOTICE PERIODS — STATE DATA
 * ----------------------------------------------------------------------------
 * ⚠️  REVIEW BEFORE LAUNCH. Notice-period rules and rent-control caps change
 *     often. `confidence` is honest:
 *        high   = well-documented, stable rule (still spot-check).
 *        medium = standard rule but verify the exact statute/citation.
 *        low    = citation is a placeholder or the rule is in flux — VERIFY.
 *
 * MODEL
 *   baseNoticeDays  Minimum written notice for a month-to-month increase.
 *   tiers           Conditions that raise the required notice (e.g. CA: 90 days
 *                   when the increase is >=10%; NY: scales with tenancy length).
 *                   The governing notice is the MAX of base + matching tiers.
 *   rentControl     none | statewide | local — surfaced as a caution, not a cap
 *                   calculation (local caps vary by city).
 * ========================================================================== */

export type RentControl = "none" | "statewide" | "local";

export interface NoticeTier {
  whenIncreasePctAtLeast?: number;
  whenTenancyMonthsAtLeast?: number;
  noticeDays: number;
  note: string;
}

export interface RentIncreaseRule {
  baseNoticeDays: number;
  tiers?: NoticeTier[];
  rentControl: RentControl;
  controlNote?: string;
  /** Extra state-specific sentence appended to the generated summary. */
  notes?: string;
  cite: LegalProvenance;
}


// Helper to cut boilerplate for the many "30 days, standard" states.
const std = (
  statute: string,
  confidence: LegalProvenance["confidence"],
  extra?: Partial<RentIncreaseRule>,
): RentIncreaseRule => ({
  baseNoticeDays: 30,
  rentControl: "none",
  cite: { statute, lastVerified: "2026-12-15", confidence },
  ...extra,
});

export const RENT_INCREASE: Record<string, RentIncreaseRule> = {
  AL: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Ala. Code § 35-9A-441", lastVerified: "2026-12-15", confidence: "medium" },
  },
  AK: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Alaska Stat. § 34.03.290", lastVerified: "2026-12-15", confidence: "medium" },
  },
  AZ: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Ariz. Rev. Stat. § 33-1375", lastVerified: "2026-12-15", confidence: "medium" },
  },
  AR: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Ark. Code § 18-17-704", lastVerified: "2026-12-15", confidence: "medium" },
  },
  CA: {
    baseNoticeDays: 30,
    tiers: [
      {
        whenIncreasePctAtLeast: 10,
        noticeDays: 90,
        note: "Increases of more than 10% (counting all increases in the past 12 months) require 90 days' notice.",
      },
    ],
    rentControl: "statewide",
    controlNote:
      "AB 1482 caps annual increases at 5% + local CPI (max 10%) for most units more than 15 years old. Many cities (LA, SF, Oakland) have stricter local control.",
    cite: {
      statute: "Cal. Civ. Code § 827",
      statuteUrl:
        "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.",
      lastVerified: "2026-12-22",
      confidence: "high",
    },
  },
  CO: {
    baseNoticeDays: 60,
    rentControl: "none",
    notes:
      "C.R.S. § 38-12-701 requires at least 60 days' written notice to raise rent on a tenancy WITHOUT a written agreement, and bars terminating such a tenancy primarily to raise rent in a way inconsistent with the section. With a written lease, increases generally take effect at renewal per the lease terms.",
    cite: {
      statute: "Colo. Rev. Stat. § 38-12-701",
      statuteUrl: "https://colorado.public.law/statutes/crs_38-12-701",
      lastVerified: "2026-07-02",
      confidence: "high",
    },
  },
  CT: {
    baseNoticeDays: 45,
    rentControl: "local",
    controlNote: "Many Connecticut towns have fair rent commissions that can review increases.",
    notes: "Since Oct 1, 2024, Connecticut requires at least 45 days' written notice of a rent increase (for tenancies of one month or less, notice equal to the rental period).",
    cite: { statute: "Conn. Gen. Stat. § 47a-4e", lastVerified: "2026-12-15", confidence: "medium" },
  },
  DE: {
    baseNoticeDays: 60,
    rentControl: "none",
    cite: { statute: "25 Del. C. § 5107", lastVerified: "2026-12-15", confidence: "medium" },
  },
  DC: {
    baseNoticeDays: 60,
    rentControl: "local",
    controlNote: "Much of DC's housing is rent-controlled; controlled units have annual adjustment limits and require the RAD Form 8 notice.",
    notes: "For notices given on or after Jan 1, 2024, DC requires the increase to take effect on a rent date more than 60 days after notice.",
    cite: { statute: "D.C. Code § 42-3509.04", statuteUrl: "https://code.dccouncil.gov/us/dc/council/code/sections/42-3509.04", lastVerified: "2026-12-15", confidence: "high" },
  },
  FL: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "Florida has no separate rent-increase statute. Since 2023, ending a month-to-month tenancy takes 30 days' notice before the end of the monthly period, so give at least that.",
    cite: { statute: "Fla. Stat. § 83.57", lastVerified: "2026-12-15", confidence: "high" },
  },
  GA: {
    baseNoticeDays: 60,
    rentControl: "none",
    notes: "Georgia treats month-to-month as a tenancy at will, which a landlord must give 60 days' notice to end; most guidance applies the same 60 days to a rent increase.",
    cite: { statute: "Ga. Code § 44-7-7", lastVerified: "2026-12-15", confidence: "medium" },
  },
  HI: {
    baseNoticeDays: 45,
    rentControl: "none",
    cite: { statute: "Haw. Rev. Stat. § 521-21", lastVerified: "2026-12-15", confidence: "medium" },
  },
  ID: std("Idaho Code § 55-307", "medium", {
    notes: "The statutory minimum for a month-to-month tenancy is 15 days; LandlordKit uses 30 days as a safe default.",
  }),
  IL: std("735 ILCS 5/9-207 (month-to-month termination; no statewide rent-increase statute)", "medium", {
    rentControl: "local",
    controlNote: "Statewide rent control is preempted. Chicago's Fair Notice Ordinance requires 60 days' notice for tenants of 6 months to 3 years and 120 days for tenants of more than 3 years.",
  }),
  IN: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "Indiana requires at least 30 days' written notice before changing the rent, unless the rental agreement says otherwise.",
    cite: { statute: "Ind. Code § 32-31-5-4", lastVerified: "2026-12-15", confidence: "medium" },
  },
  IA: {
    baseNoticeDays: 30,
    rentControl: "none",
    cite: { statute: "Iowa Code § 562A.13", lastVerified: "2026-12-15", confidence: "high" },
  },
  KS: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Kan. Stat. § 58-2570", lastVerified: "2026-12-15", confidence: "medium" },
  },
  KY: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "The 30-day rule applies where the city or county has adopted the Uniform Residential Landlord and Tenant Act; elsewhere, give reasonable written notice (30 days is standard).",
    cite: { statute: "Ky. Rev. Stat. § 383.695", lastVerified: "2026-12-15", confidence: "medium" },
  },
  LA: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "The statutory minimum for a month-to-month tenancy is 10 days; LandlordKit uses 30 days as a safe default.",
    cite: { statute: "La. Civ. Code art. 2728", lastVerified: "2026-12-15", confidence: "medium" },
  },
  ME: {
    baseNoticeDays: 45,
    tiers: [
      { whenIncreasePctAtLeast: 10, noticeDays: 75, note: "Increases of 10% or more (including several increases within 12 months that add up to 10%) need 75 days' notice." },
    ],
    rentControl: "local",
    controlNote: "Portland and a few municipalities have local rent control.",
    cite: { statute: "14 M.R.S. § 6015", lastVerified: "2026-12-15", confidence: "high" },
  },
  MD: {
    baseNoticeDays: 90,
    rentControl: "local",
    controlNote: "Montgomery and Prince George's counties have rent stabilization with their own caps.",
    notes: "Maryland requires at least 90 days' written notice of a rent increase for tenancies longer than one month (60 days for tenancies of one week to one month).",
    cite: { statute: "Md. Code, Real Prop. § 8-209", statuteUrl: "https://mgaleg.maryland.gov/2026RS/Statute_Web/grp/8-209.pdf", lastVerified: "2026-12-15", confidence: "high" },
  },
  MA: std("Mass. Gen. Laws ch. 186, § 12", "medium", {
    notes: "Notice must be at least 30 days or one full rental period, whichever is longer.",
  }),
  MI: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Mich. Comp. Laws § 554.134", lastVerified: "2026-12-15", confidence: "medium" },
  },
  MN: std("Minn. Stat. § 504B.147", "medium", {
    notes: "Minnesota generally requires one full rental period plus a day, and never less than the notice the lease requires of the tenant. Give notice before the start of the rental period preceding the increase.",
  }),
  MS: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Miss. Code § 89-8-19", lastVerified: "2026-12-15", confidence: "medium" },
  },
  MO: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Mo. Rev. Stat. § 441.060", lastVerified: "2026-12-15", confidence: "medium" },
  },
  MT: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "The statutory minimum for a month-to-month tenancy is 15 days; LandlordKit uses 30 days as a safe default.",
    cite: { statute: "Mont. Code § 70-26-109", lastVerified: "2026-12-15", confidence: "medium" },
  },
  NE: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "Give written notice at least 30 days before the rent date the increase takes effect.",
    cite: { statute: "Neb. Rev. Stat. § 76-1437", lastVerified: "2026-12-15", confidence: "medium" },
  },
  NV: {
    baseNoticeDays: 60,
    rentControl: "none",
    notes: "Nevada requires 60 days' written notice (30 days for periodic tenancies shorter than one month).",
    cite: { statute: "Nev. Rev. Stat. § 118A.300", lastVerified: "2026-12-15", confidence: "high" },
  },
  NH: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "New Hampshire requires written notice of the amount and effective date at least 30 days before the increase.",
    cite: { statute: "N.H. Rev. Stat. § 540:2", lastVerified: "2026-12-15", confidence: "medium" },
  },
  NJ: {
    baseNoticeDays: 30,
    rentControl: "local",
    controlNote: "Over 100 NJ municipalities have local rent control with their own caps and notice rules.",
    notes: "New Jersey has no fixed rent-increase notice period: the landlord serves a notice to quit plus an offer of a new tenancy at the higher rent, effective no sooner than the end of a full rental period (one month for month-to-month). Increases must not be unconscionable under the Anti-Eviction Act.",
    cite: { statute: "N.J. Stat. § 2A:18-61.1", lastVerified: "2026-12-22", confidence: "medium" },
  },
  NM: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "New Mexico requires at least 30 days' written notice of a rent increase.",
    cite: { statute: "N.M. Stat. § 47-8-15", lastVerified: "2026-12-15", confidence: "medium" },
  },
  NY: {
    baseNoticeDays: 30,
    tiers: [
      {
        whenTenancyMonthsAtLeast: 12,
        noticeDays: 60,
        note: "Tenants housed 1–2 years (or with a 1-year+ lease) get 60 days' notice.",
      },
      {
        whenTenancyMonthsAtLeast: 24,
        noticeDays: 90,
        note: "Tenants housed more than 2 years get 90 days' notice.",
      },
    ],
    notes: "The 30/60/90-day tiers apply to increases of 5% or more; the 30 days shown is a safe minimum for smaller increases.",
    rentControl: "local",
    controlNote:
      "NYC and many localities have rent stabilization with separate increase limits set by Rent Guidelines Boards.",
    cite: {
      statute: "N.Y. Real Prop. Law § 226-c",
      statuteUrl: "https://www.nysenate.gov/legislation/laws/RPP/226-C",
      lastVerified: "2026-12-22",
      confidence: "high",
    },
  },
  NC: std("N.C. Gen. Stat. § 42-14", "medium", {
    notes: "The statutory minimum for a month-to-month tenancy is 7 days; LandlordKit uses 30 days as a safe default.",
  }),
  ND: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "Notice must come at least 30 days before the month ends; the tenant may then end the lease with 25 days' notice.",
    cite: { statute: "N.D. Cent. Code § 47-16-07", lastVerified: "2026-12-15", confidence: "medium" },
  },
  OH: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Ohio Rev. Code § 5321.17", lastVerified: "2026-12-15", confidence: "medium" },
  },
  OK: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "Okla. Stat. tit. 41 § 111", lastVerified: "2026-12-15", confidence: "medium" },
  },
  OR: {
    baseNoticeDays: 90,
    rentControl: "statewide",
    controlNote:
      "Oregon caps annual increases at 7% + CPI, never more than 10%: 9.5% for 2026 and 10% for 2027 (published by DAS). Only one increase per 12 months, none during the first year of a tenancy, and buildings under 15 years old are exempt from the cap (but not the 90-day notice).",
    cite: {
      statute: "Or. Rev. Stat. §§ 90.323 / 90.324",
      statuteUrl: "https://www.oregon.gov/das/OEA/Pages/rent-stabilization.aspx",
      lastVerified: "2026-12-15",
      confidence: "high",
    },
  },
  PA: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "The statutory minimum for a month-to-month tenancy is 15 days; LandlordKit uses 30 days as a safe default.",
    cite: { statute: "68 Pa. Stat. § 250.501", lastVerified: "2026-12-15", confidence: "medium" },
  },
  RI: {
    baseNoticeDays: 60,
    rentControl: "none",
    notes: "Since June 2024, Rhode Island requires 60 days' written notice of any rent increase, and 120 days for month-to-month tenants over 62 (assisted and independent living facilities excluded).",
    cite: {
      statute: "R.I. Gen. Laws § 34-18-16.1",
      statuteUrl: "https://webserver.rilegislature.gov/Statutes/TITLE34/34-18/34-18-16.1.htm",
      lastVerified: "2026-12-22",
      confidence: "high",
    },
  },
  SC: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "S.C. Code § 27-40-770", lastVerified: "2026-12-15", confidence: "medium" },
  },
  SD: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "Give written notice at least 30 days before the month ends; the tenant may terminate within 15 days of receiving it.",
    cite: { statute: "S.D. Codified Laws § 43-32-13", lastVerified: "2026-12-15", confidence: "medium" },
  },
  TN: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "Applies in counties covered by the Uniform Residential Landlord and Tenant Act; elsewhere the lease controls. 30 days is the practical floor.",
    cite: { statute: "Tenn. Code § 66-28-512", lastVerified: "2026-12-15", confidence: "medium" },
  },
  TX: std("No specific Texas statute (governed by the lease/rental period)", "medium", {
    notes:
      "Texas has no statute mandating advance notice of a rent increase; for month-to-month, give notice at least one rental period (commonly 30 days) ahead, or as the lease requires.",
  }),
  UT: std("Utah Code § 78B-6-802", "medium", {
    notes: "The statutory minimum for a month-to-month tenancy is 15 days; LandlordKit uses 30 days as a safe default.",
  }),
  VT: {
    baseNoticeDays: 60,
    rentControl: "local",
    controlNote: "Burlington requires 90 days' written notice.",
    notes: "The increase takes effect on the first day of the rental period after 60 days' actual notice.",
    cite: { statute: "9 V.S.A. § 4455", lastVerified: "2026-12-15", confidence: "high" },
  },
  VA: std("Va. Code § 55.1-1253", "medium", {
    notes: "For leases with a renewal or auto-renewal clause, landlords owning more than four units must give 60 days' written notice of a rent increase before the term ends (Va. Code § 55.1-1204).",
  }),
  WA: {
    baseNoticeDays: 90,
    rentControl: "statewide",
    controlNote:
      "Washington's rent-stabilization law (HB 1217, effective May 7, 2025) requires at least 90 days' written notice for ANY rent increase and caps most annual increases at 7% + CPI (10% max). Specific notice forms are required, and cap exemptions (e.g. newer buildings) must be claimed in the notice — see the WA Dept. of Commerce HB 1217 landlord resource center.",
    cite: {
      statute: "Rev. Code Wash. § 59.18.140(3) (as amended by HB 1217, 2025)",
      statuteUrl: "https://app.leg.wa.gov/rcw/default.aspx?cite=59.18.140",
      lastVerified: "2026-07-02",
      confidence: "high",
    },
  },
  WV: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "No statute sets a separate rent-increase notice period; 30 days matches the notice required to end a month-to-month tenancy and is the standard practice.",
    cite: { statute: "W. Va. Code § 37-6-5", lastVerified: "2026-12-15", confidence: "medium" },
  },
  WI: std("Wis. Stat. § 704.19", "medium", {
    notes: "The statutory minimum for a month-to-month tenancy is 28 days; LandlordKit uses 30 days as a safe default.",
  }),
  WY: {
    baseNoticeDays: 30,
    rentControl: "none",
    notes: "Wyoming has no rent-increase notice statute; give at least one full rental period (30 days for month-to-month).",
    cite: { statute: "No specific Wyoming statute (common law: one full rental period)", lastVerified: "2026-12-15", confidence: "medium" },
  },
};

export const getRentIncreaseRule = (code: string): RentIncreaseRule | undefined =>
  RENT_INCREASE[code];

export const rentIncreaseStateCodes = (): string[] => Object.keys(RENT_INCREASE);
