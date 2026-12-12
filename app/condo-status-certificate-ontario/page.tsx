import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/condo-status-certificate-ontario" },
  title: "Ontario Condo Status Certificate: What to Check",
  description:
    "The status certificate is the document that tells you what you're really buying: fees, arrears, reserve fund, lawsuits. Max $100, within 10 days, and it binds the corporation. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Who orders the status certificate — me or the seller?",
    a: "Anyone can request one — the Condominium Authority of Ontario says so, and the Act doesn't say who orders or pays. In practice the buyer's lawyer or agent orders it from the property manager, or the seller orders one before listing. Agree in the offer who pays the fee (at most $100, taxes in).",
  },
  {
    q: "What if the corporation is late providing it?",
    a: "If the 10 days pass without the certificate, the corporation is deemed to have certified, the next day, that there are no arrears, no fee increase and no reserve fund assessment (Condominium Act, s. 76(5)). That deemed certification is the corporation's problem, not yours — but a late certificate still eats into the time you have to read it before subjects come off, so order it the day the offer is accepted.",
  },
  {
    q: "Is there a status certificate for a new, pre-construction condo?",
    a: "No — the corporation doesn't exist yet, so there is no certificate to get. The information is in the developer's disclosure statement instead. The status certificate only exists for resale condos, where a corporation is already running the building.",
  },
];

export default function CondoStatusCertificateOntarioPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Ontario condo status certificate — what it is and what to check
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Before you buy a resale condo in Ontario, one document tells you what
        you&apos;re really buying: the status certificate. It is the
        corporation&apos;s official report on one unit and the building behind
        it — the fees, the arrears, the reserve fund, the lawsuits — and it
        binds the corporation to what it says. Read it before subjects come
        off, not after.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          What it is
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          A status certificate is the condo corporation&apos;s report on a
          unit and the corporation, given on the Condominium Authority of
          Ontario&apos;s mandatory form (since January 1, 2020). Anyone can
          request one — buyers, owners, lenders and their lawyers. It is a
          snapshot on the date it is issued: it records the building as of
          one day, so an old certificate misses whatever happened since.
        </p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            <strong>Cost:</strong> at most $100, including all applicable
            taxes (O. Reg. 48/01, s. 18(4)). Some managers charge more for a
            rush — but the law still requires a $100, 10-day option.
          </li>
          <li>
            <strong>Deadline:</strong> within 10 days after the corporation
            receives both your request and the fee (Condominium Act,
            s. 76(3)).
          </li>
          <li>
            <strong>Effect:</strong> it binds the corporation, as of its
            date, for the information it contains, as against a buyer or
            mortgage lender who relies on it (s. 76(6)).
          </li>
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          What&apos;s inside
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          The Act (s. 76) and the regulation (O. Reg. 48/01, s. 18) list what
          goes in. Read it in this order:
        </p>
        <h3 className="mt-5 font-bold text-ink">This unit&apos;s money</h3>
        <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            The common expenses (condo fees) for the unit, and whether the
            owner is behind on them — and whether a lien for unpaid fees is
            registered against the unit.
          </li>
          <li>
            Any increase in the unit&apos;s fees the board has declared since
            the current year&apos;s budget, and why.
          </li>
          <li>
            Any special assessments the board has levied against the unit
            since that budget — to top up the reserve fund or the operating
            fund — and why.
          </li>
          <li>
            Anything the corporation knows of that may raise the unit&apos;s
            fees.
          </li>
        </ul>
        <h3 className="mt-5 font-bold text-ink">
          The corporation&apos;s finances
        </h3>
        <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            The current year&apos;s budget, a statement that it is accurate,
            and any surplus or deficit it may produce.
          </li>
          <li>
            The last audited financial statements and the auditor&apos;s
            report.
          </li>
          <li>
            The reserve fund: information about the latest reserve fund study
            and its updates, the balance (as of a month-end no more than 90
            days before the certificate&apos;s date), and any current plan to
            increase the fund — and whether it is being carried out.
          </li>
        </ul>
        <h3 className="mt-5 font-bold text-ink">The rest of the package</h3>
        <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            Outstanding judgments against the corporation and any lawsuits it
            is involved in.
          </li>
          <li>
            The insurance summary — what is covered and the deductible.
          </li>
          <li>
            The declaration, by-laws and rules, the management agreement, and
            the budget.
          </li>
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          What to check before subjects come off
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            <strong>Arrears and liens.</strong> Any unpaid fees, and whether
            a certificate of lien is registered — arrears follow the unit, not
            the seller.
          </li>
          <li>
            <strong>Fee increases and assessments.</strong> An increase
            already declared, or an assessment already levied, is money you
            will pay. Ask why, and whether more is coming.
          </li>
          <li>
            <strong>The reserve fund.</strong> Compare the balance with what
            the latest reserve fund study says the fund should hold, and check
            the study&apos;s date. A low fund plus big work due soon is how
            special assessments happen.
          </li>
          <li>
            <strong>Lawsuits and judgments.</strong> An outstanding judgment
            against the corporation is a cost every owner shares.
          </li>
          <li>
            <strong>The rules.</strong> Pets, leasing, parking, renovations,
            noise — the declaration, by-laws and rules in the package are the
            ones you will live under.
          </li>
        </ul>
        <p className="mt-5">
          <Link
            href="/buyer-checklist"
            className="font-semibold text-teal underline underline-offset-2"
          >
            Run the full buyer checklist →
          </Link>
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          And get your lawyer to review the whole package before subjects
          come off — or get the $39 pre-purchase review, which reads the
          status certificate, the minutes and the reserve fund study for you
          and flags the levies and red flags in plain language.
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
            href={PROVINCES.ON.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Ontario Condominium Authority Tribunal
          </a>{" "}
          before acting. In British Columbia the equivalent document is the
          Form B Information Certificate — within 1 week, max $35 plus
          copying.
        </p>
      </div>
    </div>
  );
}
