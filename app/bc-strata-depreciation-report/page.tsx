import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES, RESERVE_FUND } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/bc-strata-depreciation-report" },
  title: "BC Strata Depreciation Report: How to Read It",
  description:
    "Every BC strata with 5+ lots needs a depreciation report every 5 years: a 30-year plan for the building's big repairs. What it contains, who can write it, and what 'healthy' looks like. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Does the strata have to follow the report's funding models?",
    a: "No. The report must show at least three funding models, but the strata doesn't have to adopt any of them. That's why the report alone doesn't tell you whether the building is funded — check which model, if any, the strata is actually following, and whether contributions match it.",
  },
  {
    q: "What if there's no depreciation report at all?",
    a: "For a strata with 5 or more lots, a report is required at least every 5 years — and since July 1, 2024 there is no 3/4 vote to defer it. A missing or out-of-date report is a red flag: ask the council in writing when the last report was done, and check the Form B and the minutes. If you're buying, a missing report is a reason to get your lawyer involved before subjects come off.",
  },
  {
    q: "Can the owners vote to skip the depreciation report?",
    a: "Not under the current rules. The old system let owners defer a report by a 3/4 vote; that deferral was removed effective July 1, 2024. Every strata with 5 or more lots must get a new report at least every 5 years, from a qualified person listed in the regulation.",
  },
];

export default function BcStrataDepreciationReportPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        BC strata depreciation report — what it is and how to read it
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        A depreciation report is the one document that predicts your next
        special levy. It estimates what the building&apos;s big repairs will
        cost over the next 30 years — roof, windows, elevator, parkade — and
        whether the savings set aside for them will cover it. If you own in a
        BC strata, or you&apos;re about to buy into one, this is the report
        to read first.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          The cycle — every 5 years, no skipping
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            Every strata with 5 or more lots must get a new depreciation
            report at least every 5 years (Strata Property Act, s. 94).
          </li>
          <li>
            Since July 1, 2024, the old 3/4-vote deferral is gone — owners
            can no longer vote to put the report off.
          </li>
          <li>
            The report is prepared by a qualified person — since July 1,
            2025, that means one of six designated professions: a
            professional engineer or professional licensee engineering, an
            architect or architectural technologist, an applied science
            technologist or certified technician, an Accredited Appraiser
            Canadian Institute, a certified reserve planner, or a
            Professional Quantity Surveyor.
          </li>
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          What&apos;s inside (Strata Property Regulation, s. 6.2)
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            A physical component inventory and evaluation, based on an
            on-site visual inspection — what the building has, how long each
            item should last, and what condition it is in.
          </li>
          <li>
            A summary of the repair and maintenance work that usually happens
            less often than once a year, over the next 30 years.
          </li>
          <li>
            A financial forecast of what those repairs will cost over 30
            years, and at least three cash-flow funding models for the
            contingency reserve fund.
          </li>
          <li>
            An executive summary — and, where it applies to the building, air
            conditioning and ventilation.
          </li>
        </ul>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          For a new building, the owner developer also helps pay for the
          first report: for stratas established on or after July 1, 2027, the
          developer must contribute $5,000 plus $200 per strata lot, to a
          maximum of $30,000, toward that first depreciation report.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          The contingency reserve fund — and what &ldquo;healthy&rdquo; looks
          like
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          The depreciation report plans the contingency reserve fund (CRF) —
          the building&apos;s savings for big repairs. Every year the strata
          must put at least 10% of its operating budget into the CRF (since
          November 1, 2023). Spending from the CRF usually needs a 3/4 vote —
          but only a majority vote to get a depreciation report or do work the
          report recommends.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          A healthy building is one where the report is current, the fund
          balance is tracking one of the report&apos;s funding models, and
          the big items due in the next 5 years are covered. Watch for these
          red flags:
        </p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          {RESERVE_FUND.redFlags.map((flag, i) => (
            <li key={i}>{flag}</li>
          ))}
        </ul>
        <p className="mt-5">
          <Link
            href="/reserve-fund"
            className="font-semibold text-teal underline underline-offset-2"
          >
            Compare with the Ontario reserve fund study →
          </Link>
        </p>
      </div>

      {/* FAQ */}
      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Questions people ask
        </h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-bg px-5 py-4"
            >
              <summary className="cursor-pointer list-none text-[15px] font-bold text-teal marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {f.q}
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  >
                    ▾
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          General information, not legal advice. Confirm your situation with
          the{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href={PROVINCES.BC.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            BC Civil Resolution Tribunal
          </a>{" "}
          before acting. If you&apos;re buying, the $39 pre-purchase review
          reads the report for you and flags the levies and red flags in
          plain language.
        </p>
      </div>
    </div>
  );
}
