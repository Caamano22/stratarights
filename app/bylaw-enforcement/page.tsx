import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/bylaw-enforcement" },
  title:
    "Strata Bylaw Enforcement in BC & Ontario",
  description:
    "Bylaw enforcement is a procedure, and fines imposed without it get overturned. BC's section 135 steps and fine limits, and Ontario's no-fine compliance route — for councils doing it right and owners checking it was done right. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Does the strata have to warn me before fining me?",
    a: "In BC there is no separate warning step in the Act — but the section 135 process does the warning's job: before any fine, the strata must give you the particulars of the complaint in writing and a reasonable opportunity to answer. A fine that arrives with no particulars before it skipped a step, and that is exactly what the Civil Resolution Tribunal overturns fines for. In Ontario there are no fines to warn about — enforcement is compliance letters, chargebacks of real costs, and orders.",
  },
  {
    q: "Can council fine an owner at the same meeting where the complaint comes up?",
    a: "No. In BC the order is fixed: complaint, written particulars, a reasonable opportunity to answer (including a hearing if the owner asks), then a written decision. A fine decided the same night the complaint is first raised skips at least two of those steps. Council can discuss the complaint at the meeting — it just can't land the fine there.",
  },
  {
    q: "The owner never asked for a hearing. Is the fine still valid?",
    a: "In BC, yes — the hearing is the owner's to request. What the strata must do is give a reasonable opportunity to answer, including a hearing if one is asked for. But the other steps are not optional: no written particulars beforehand, or no written decision after, and the fine is exposed. Owners can also request a hearing at a council meeting under s. 34.1 — councils should treat that request as part of the process, not an interruption of it.",
  },
];

export default function BylawEnforcementPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Before your strata fines you: how bylaw enforcement is supposed to
        work
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Enforcement is a procedure, not a shortcut — and most fines that get
        overturned fall on procedure, not on whether the bylaw was broken.
        This page is written for councils and boards who want their
        enforcement to stand. It doubles as the checklist for owners who want
        to know whether theirs was done properly.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            British Columbia — the section 135 checklist
          </h2>
          <h3 className="mt-5 font-bold text-ink">
            Step 0 — Make sure the bylaw exists
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            A fine enforces a bylaw or a rule — so check the registered
            bylaws first. A bylaw amendment needs a 3/4 vote of owners and
            has no effect until it is filed at the Land Title Office
            (s. 128). A rule or a noticeboard sheet is not the bylaw.
          </p>
          <h3 className="mt-6 font-bold text-ink">
            Steps 1–4 — What s. 135 requires, in order
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>Receive a complaint about the contravention.</li>
            <li>
              Give the owner the particulars in writing — what they
              supposedly did, and when.
            </li>
            <li>
              Give them a reasonable opportunity to answer, including a
              hearing if they ask for one. An owner can also request a
              hearing at a council meeting under s. 34.1.
            </li>
            <li>Give them written notice of the decision to fine.</li>
          </ul>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
            There is no separate warning step in the Act — the particulars
            letter is the warning. It tells the owner what is alleged and
            gives them the chance to answer, and for an ongoing breach, to
            stop it, before any fine is decided. Skipping a step is the most
            common reason fines get overturned at the Civil Resolution
            Tribunal.
          </p>
          <h3 className="mt-6 font-bold text-ink">The limits</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Strata Property Regulation, s. 7.1 sets the ceiling — the
            strata&apos;s own bylaws may set lower amounts, but never
            higher:
          </p>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>At most $200 per contravention of a bylaw.</li>
            <li>At most $50 per contravention of a rule.</li>
            <li>
              At most $1,000 per day for a short-term rental bylaw breach.
            </li>
            <li>
              For a continuing breach, a further fine at most every 7 days
              (daily for short-term rentals).
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Collecting it</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              A fine can&apos;t be put on a lien — s. 116(3)(c) keeps fines
              and the costs of remedying a contravention off it.
            </li>
            <li>
              The strata collects through the Civil Resolution Tribunal or
              the courts, or by withholding a Form F when the unit sells.
            </li>
            <li>
              Enforce the bylaw as registered, and enforce it consistently.
              Selective enforcement and skipped steps are the two things
              that undo fines at the CRT.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=fines"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check a fine against the rules in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/dispute-strata-fine-bc"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Owners: how to dispute a fine, step by step →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            Ontario — no fines, so enforcement is a paper trail
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
            The Condominium Act, 1998 gives condo corporations no fining
            power. Enforcement done properly in Ontario is a documented
            ladder — notice, a chance to comply, then escalation — and the
            amounts that do change hands are real costs, never penalties.
          </p>
          <h3 className="mt-5 font-bold text-ink">The ladder</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Start with a written compliance letter: the provision breached,
              what happened, and what compliance looks like. Keep a copy —
              the paper trail is the enforcement.
            </li>
            <li>
              Charge back actual costs only — repairs, or the legal costs of
              enforcement where the declaration allows it. A chargeback must
              trace to a real cost, with an invoice behind it; a round-number
              &ldquo;fine&rdquo; has no footing. Legal-cost chargebacks have
              been found unreasonable where there was no order first (Amlani,
              2020).
            </li>
            <li>
              If the breach continues, compliance disputes go through
              mediation and then arbitration (s. 132) before court.
            </li>
            <li>
              Seek a compliance order (s. 134) — a court order, or a
              Condominium Authority Tribunal order for matters in the
              CAT&apos;s jurisdiction, requiring the owner or occupant to
              stop breaking the declaration, by-laws or rules.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            What the CAT covers — and what it costs
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              The CAT hears disputes about records, pets, vehicles, parking,
              storage and nuisances — filing $25, mediation $50, adjudication
              $125.
            </li>
            <li>
              Enforce the documents as written, and consistently. Selective
              enforcement is itself one of the complaints the CAT hears.
            </li>
            <li>
              An unpaid chargeback added to a unit&apos;s common expenses can
              become a lien (s. 85) — which is why the cost behind it has to
              be real and documented.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=fines"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check a charge against the rules in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/can-my-strata-fine-me"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Owners: can my strata fine me? →
            </Link>
          </p>
        </div>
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
          or the{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href={PROVINCES.ON.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Ontario Condominium Authority Tribunal
          </a>{" "}
          before acting.
        </p>
      </div>
    </div>
  );
}
