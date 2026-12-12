import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/can-my-strata-fine-me" },
  title: "Can My Strata Fine Me in BC? Ontario Condo Fines",
  description:
    "In BC, yes — up to $200 per bylaw breach, and only if the strata follows the section 135 procedure. In Ontario, condo corporations have no general power to fine.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Can the strata fine me for my dog?",
    a: "In British Columbia, yes — a pet bylaw breach can be fined like any other, up to $200, and only through the section 135 procedure. But a bylaw can't apply to a pet that already lived with you before the bylaw passed (SPA s. 123(2)), and guide and service dogs are exempt (s. 123(3)). In Ontario, there is no fine — the corporation enforces through compliance orders, and pet disputes go to the Condominium Authority Tribunal.",
  },
  {
    q: "I already paid the fine. Can I still dispute it?",
    a: "Paying a fine can be treated as accepting it, so it is much harder to dispute afterwards. If you think the fine was wrong — the procedure was skipped, the amount is over the limit, or the bylaw was never properly adopted — dispute it in writing first and don't pay it just to make it go away. If you already paid, get advice before spending more on a dispute.",
  },
  {
    q: "Can a fine be put on a lien against my unit?",
    a: "In British Columbia, no — section 116(3)(c) of the Strata Property Act says a lien cannot be registered for a fine or the costs of remedying a contravention. A fine is collected through the Civil Resolution Tribunal or the courts, or by withholding a Form F when the unit sells. In Ontario, a chargeback added to your common expenses can become a lien (s. 85) — but a chargeback is a real cost, not a fine.",
  },
];

export default function CanMyStrataFineMePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Can my strata fine me?
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The short answer depends on your province — and in both provinces, the
        answer is less than the building usually claims. In British Columbia a
        strata can fine you, but only within strict limits and only if it
        follows the procedure in the Strata Property Act. In Ontario, condo
        corporations have no general power to fine at all.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            British Columbia — yes, with limits and a procedure
          </h2>
          <h3 className="mt-5 font-bold text-ink">The limits</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Strata Property Regulation, s. 7.1 sets the ceiling — your
            strata&apos;s own bylaws may set lower amounts, but never higher:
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
          <h3 className="mt-6 font-bold text-ink">
            What the strata must do first (s. 135)
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>Receive a complaint about the contravention.</li>
            <li>
              Give you the particulars in writing — what you supposedly did,
              and when.
            </li>
            <li>
              Give you a reasonable opportunity to answer, including a hearing
              if you ask for one.
            </li>
            <li>Give you written notice of its decision to fine you.</li>
          </ul>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
            If any of those steps was skipped, the fine may be invalid — the
            Civil Resolution Tribunal has struck fines down for exactly that.
          </p>
          <h3 className="mt-6 font-bold text-ink">If you&apos;re fined</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Ask in writing for the complaint particulars and a hearing (you
              can request a hearing at a council meeting under s. 34.1).
            </li>
            <li>
              Keep every letter and the date you received it. Do not just pay
              it to make it go away — paying can be treated as accepting it.
            </li>
            <li>
              If the strata won&apos;t back down, dispute it at the Civil
              Resolution Tribunal — it hears most strata disputes in BC.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=fines"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check your fine in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/letter"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Generate a fine-dispute letter →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            Ontario — no general power to fine
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
            The Condominium Act, 1998 gives condo corporations no fining
            power. A &ldquo;fine&rdquo; on your statement in Ontario is
            something else wearing a fine&apos;s name — and the distinction
            matters, because the thing it actually is has rules of its own.
          </p>
          <h3 className="mt-5 font-bold text-ink">
            What the corporation can do instead
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Charge back actual costs — repairs, or the legal costs of
              enforcement where the declaration allows it. A chargeback must
              trace to a real cost; a round-number &ldquo;fine&rdquo; with
              nothing behind it has no footing.
            </li>
            <li>
              Seek a compliance order (s. 134) — a court order, or a
              Condominium Authority Tribunal order for matters in the
              CAT&apos;s jurisdiction, requiring the owner or occupant to stop
              breaking the declaration, by-laws or rules.
            </li>
            <li>
              Lien the unit for unpaid common expenses, including chargebacks
              added to them (s. 85) — so an unpaid chargeback can still become
              a lien.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">If you&apos;re charged</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Ask what the amount actually is: a cost, with an invoice behind
              it — or a penalty dressed up as one? Ask for the breakdown in
              writing.
            </li>
            <li>
              If the dispute is about pets, parking, vehicles, storage or a
              nuisance, the Condominium Authority Tribunal can hear it (filing
              $25, mediation $50, adjudication $125).
            </li>
            <li>
              Other compliance disputes go through mediation and then
              arbitration (s. 132) before court.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=fines"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check your charge in the rights checker →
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
