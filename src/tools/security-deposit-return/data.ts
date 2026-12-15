import type { LegalProvenance } from "@/lib/legal";

/* ============================================================================
 * SECURITY DEPOSIT RETURN DEADLINES — STATE DATA
 * ----------------------------------------------------------------------------
 * ⚠️  REVIEW BEFORE LAUNCH. Return deadlines and itemization rules vary; some
 *     states use a different deadline when deductions are taken. `confidence`
 *     flags reliability; verify each against the cited statute.
 *
 * MODEL
 *   deadlineDays            Days after move-out to return the deposit (standard).
 *   deadlineDaysIfDeducting Optional alternate deadline when deductions apply.
 *   itemization             Whether an itemized list of deductions is required.
 *   penalty                 Short note on the penalty for non-compliance.
 * ========================================================================== */

export interface DepositReturnRule {
  deadlineDays: number;
  deadlineDaysIfDeducting?: number;
  itemization: boolean;
  penalty?: string;
  cite: LegalProvenance;
}

const V = "2026-06-01";

const rule = (
  deadlineDays: number,
  confidence: LegalProvenance["confidence"],
  statute: string,
  extra?: Partial<DepositReturnRule>,
): DepositReturnRule => ({
  deadlineDays,
  itemization: true,
  cite: { statute, lastVerified: V, confidence },
  ...extra,
});

/** Re-verified 2026-12-15 against statute text (official site or quoted
 *  statutory language) plus at least one secondary source. */
const ruleV = (
  deadlineDays: number,
  confidence: LegalProvenance["confidence"],
  statute: string,
  extra?: Partial<DepositReturnRule>,
): DepositReturnRule => ({
  deadlineDays,
  itemization: true,
  cite: { statute, lastVerified: "2026-12-15", confidence },
  ...extra,
});

export const DEPOSIT_RETURN: Record<string, DepositReturnRule> = {
  AL: ruleV(60, "medium", "Ala. Code § 35-9A-201"),
  AK: ruleV(14, "high", "Alaska Stat. § 34.03.070", { penalty: "14 days applies when the tenant gave proper notice to end the tenancy; otherwise the landlord has 30 days." }),
  AZ: ruleV(14, "high", "Ariz. Rev. Stat. § 33-1321", { penalty: "The 14 days exclude weekends and legal holidays, and run after the tenant demands the deposit back. Up to 2x the wrongfully withheld amount." }),
  AR: ruleV(60, "medium", "Ark. Code § 18-16-305", { penalty: "Arkansas's deposit statutes don't apply to landlords who own 5 or fewer units unless a third party manages them. Up to 2x the amount wrongfully withheld." }),
  CA: rule(21, "high", "Cal. Civ. Code § 1950.5", { penalty: "Up to 2x the deposit for bad-faith retention." }),
  CO: ruleV(30, "medium", "Colo. Rev. Stat. § 38-12-103", { penalty: "The deadline is one month after move-out unless the lease sets a longer one (60 days maximum). Missing it forfeits the right to withhold anything; willful retention can cost treble damages." }),
  CT: ruleV(21, "high", "Conn. Gen. Stat. § 47a-21", { penalty: "Up to 2x the deposit. Deadline is 21 days after move-out or 15 days after receiving the forwarding address, whichever is later." }),
  DE: ruleV(20, "medium", "25 Del. C. § 5514"),
  DC: ruleV(45, "medium", "D.C. Code § 42-3502.17; 14 DCMR § 309"),
  FL: ruleV(15, "medium", "Fla. Stat. § 83.49", { deadlineDaysIfDeducting: 30, penalty: "Tenant must object to a claim within 15 days." }),
  GA: ruleV(30, "medium", "Ga. Code § 44-7-34"),
  HI: ruleV(14, "medium", "Haw. Rev. Stat. § 521-44"),
  ID: ruleV(21, "medium", "Idaho Code § 6-321", { penalty: "The lease can set a different period, but never more than 30 days." }),
  IL: ruleV(45, "high", "765 ILCS 710", { deadlineDaysIfDeducting: 30 }),
  IN: ruleV(45, "medium", "Ind. Code § 32-31-3-12"),
  IA: ruleV(30, "high", "Iowa Code § 562A.12"),
  KS: ruleV(30, "medium", "Kan. Stat. § 58-2550"),
  KY: ruleV(30, "low", "Ky. Rev. Stat. § 383.580", { penalty: "KRS 383.580 applies only where the local government has adopted the Uniform Residential Landlord and Tenant Act; elsewhere there is no statutory deadline. Check your city or county." }),
  LA: ruleV(30, "medium", "La. Rev. Stat. § 9:3251", { penalty: "One month to return the deposit; since Aug 1, 2026 (Act 63) the itemized statement may follow up to 15 days later. Willful failure: the greater of $300 or 2x the amount withheld." }),
  ME: ruleV(21, "high", "14 M.R.S. § 6033", { penalty: "21 days for a tenancy at will; a written lease may set a longer period, up to 30 days. Missing it forfeits the right to withhold; bad-faith retention costs 2x plus fees." }),
  MD: ruleV(45, "high", "Md. Code, Real Prop. § 8-203", { penalty: "Up to 3x plus fees for bad faith." }),
  MA: ruleV(30, "high", "Mass. Gen. Laws ch. 186 § 15B", { penalty: "Up to 3x the deposit plus fees." }),
  MI: ruleV(30, "high", "Mich. Comp. Laws § 554.609"),
  MN: ruleV(21, "high", "Minn. Stat. § 504B.178", { penalty: "Bad-faith retention can incur punitive damages." }),
  MS: ruleV(45, "medium", "Miss. Code § 89-8-21"),
  MO: ruleV(30, "high", "Mo. Rev. Stat. § 535.300", { penalty: "Up to 2x for wrongful withholding." }),
  MT: ruleV(10, "high", "Mont. Code § 70-25-202", { deadlineDaysIfDeducting: 30 }),
  NE: ruleV(14, "high", "Neb. Rev. Stat. § 76-1416"),
  NV: ruleV(30, "medium", "Nev. Rev. Stat. § 118A.242"),
  NH: ruleV(30, "high", "N.H. Rev. Stat. § 540-A:7"),
  NJ: ruleV(30, "medium", "N.J. Stat. § 46:8-21.1", { penalty: "Double damages plus fees for wrongful withholding." }),
  NM: ruleV(30, "medium", "N.M. Stat. § 47-8-18"),
  NY: rule(14, "high", "N.Y. Gen. Oblig. Law § 7-108", { penalty: "Loss of the right to retain any deposit if late." }),
  NC: ruleV(30, "high", "N.C. Gen. Stat. § 42-52", { penalty: "If the full claim can't be determined in 30 days, send an interim accounting by day 30 and a final accounting by day 60. Willful noncompliance voids the right to keep any of the deposit." }),
  ND: ruleV(30, "medium", "N.D. Cent. Code § 47-16-07.1"),
  OH: ruleV(30, "high", "Ohio Rev. Code § 5321.16", { penalty: "Up to 2x the wrongfully withheld amount plus fees." }),
  OK: ruleV(45, "medium", "Okla. Stat. tit. 41 § 115", { penalty: "The 45 days run from the tenant's written demand for the deposit; a tenant who makes no demand within 6 months forfeits it." }),
  OR: ruleV(31, "medium", "Or. Rev. Stat. § 90.300"),
  PA: ruleV(30, "medium", "68 Pa. Stat. § 250.512", { penalty: "Up to 2x for retention beyond 30 days." }),
  RI: ruleV(20, "high", "R.I. Gen. Laws § 34-18-19", { penalty: "20 days runs from the latest of move-out, return of possession, or the tenant giving a forwarding address." }),
  SC: ruleV(30, "medium", "S.C. Code § 27-40-410"),
  SD: {
    deadlineDays: 21,
    itemization: true,
    penalty: "21 days runs from move-out and receipt of the tenant's mailing address. An itemized accounting is due within 45 days if the tenant asks. Noncompliance forfeits the right to withhold anything; bad faith adds up to $200 in punitive damages.",
    cite: {
      statute: "S.D. Codified Laws § 43-32-24",
      statuteUrl: "https://sdlegislature.gov/Statutes/43-32-24",
      lastVerified: "2026-12-15",
      confidence: "high",
    },
  },
  TN: ruleV(30, "medium", "Tenn. Code § 66-28-301", { penalty: "This statute applies only in Tennessee counties covered by the Uniform Residential Landlord and Tenant Act (larger counties); elsewhere the lease controls." }),
  TX: ruleV(30, "medium", "Tex. Prop. Code § 92.103", { penalty: "Up to 3x plus $100 and fees for bad faith." }),
  UT: ruleV(30, "high", "Utah Code § 57-17-3"),
  VT: ruleV(14, "medium", "9 V.S.A. § 4461", { penalty: "Seasonal rentals get 60 days. Missing the deadline forfeits the right to withhold; willful retention costs 2x plus fees." }),
  VA: ruleV(45, "medium", "Va. Code § 55.1-1226"),
  WA: {
    deadlineDays: 30,
    itemization: true,
    penalty: "Full deposit forfeited for a late/missing statement; up to 2x for intentional refusal.",
    cite: {
      statute: "Rev. Code Wash. § 59.18.280",
      statuteUrl: "https://app.leg.wa.gov/rcw/default.aspx?cite=59.18.280",
      lastVerified: "2026-07-02",
      confidence: "high",
    },
  },
  WV: ruleV(60, "medium", "W. Va. Code § 37-6A-2", { penalty: "Due within 60 days after move-out, or within 45 days after a new tenant moves in, whichever is sooner." }),
  WI: ruleV(21, "high", "Wis. Admin. Code ATCP § 134.06", { penalty: "The deposit rule is in the administrative code (ATCP 134.06(2)); see also Wis. Stat. § 704.28." }),
  WY: ruleV(30, "medium", "Wyo. Stat. § 1-21-1208", { deadlineDaysIfDeducting: 60 }),
};

export const getDepositReturnRule = (code: string): DepositReturnRule | undefined =>
  DEPOSIT_RETURN[code];
export const depositReturnStateCodes = (): string[] => Object.keys(DEPOSIT_RETURN);
