import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/dispute-strata-fine-bc" },
  title: "How to Dispute a Strata Fine in BC",
  description:
    "A BC strata fine can be overturned if the section 135 procedure wasn't followed. Ask for the particulars and a hearing in writing, then the Civil Resolution Tribunal. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Can I just refuse to pay the fine?",
    a: "Refusing without disputing it doesn't make it go away. A fine can't be put on a lien (SPA s. 116(3)(c)), but the strata can still pursue it — through the Civil Resolution Tribunal or the courts, or by withholding a Form F when the unit sells. Dispute it in writing and, if needed, at the CRT, rather than ignoring it.",
  },
  {
    q: "Does the fine have to be in the bylaws?",
    a: "Yes — a fine has to be for a contravention of a bylaw or a rule, and within the limits in Strata Property Regulation s. 7.1 ($200 per bylaw breach, $50 per rule, $1,000 a day for short-term rentals). Check the registered bylaws, not just the rules sheet on the noticeboard — and check the bylaw was properly adopted by a 3/4 vote and filed at the Land Title Office (s. 128). An unfiled bylaw change has no effect.",
  },
  {
    q: "How long does the CRT take?",
    a: "It moves in stages, and you can settle and exit at any point: the Solution Explorer and Dispute Notice, a 14-day response window, then negotiation, then facilitation with a case manager, then a tribunal decision if nothing settles. Most of the process is online and in writing. The filing fee for a strata claim is $125 online ($150 by email or mail), and a final decision costs $100.",
  },
];

export default function DisputeStrataFineBcPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        How to dispute a strata fine in BC
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        A BC strata fine is only valid if the strata followed the procedure in
        section 135 of the Strata Property Act — complaint, written
        particulars, a chance to answer, written decision. Skip a step, and
        the fine can be overturned: the Civil Resolution Tribunal has struck
        fines down for exactly that. Here is how to dispute one, step by
        step.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Step 1 — Get the particulars in writing
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          Before a strata can fine you, it must give you the particulars of
          the complaint in writing — what you supposedly did, and when. If
          you haven&apos;t received that, say so in writing and ask for it.
          In the same letter, ask for a hearing: you can request a hearing at
          a council meeting under s. 34.1, and the strata must give you a
          reasonable opportunity to answer, including that hearing.
        </p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            Ask for the hearing in writing as soon as the fine lands — don&apos;t
            wait for the next council meeting.
          </li>
          <li>
            Keep every letter and the date you received it.
          </li>
          <li>
            Do not just pay the fine to make it go away — paying can be
            treated as accepting it.
          </li>
        </ul>
        <p className="mt-5">
          <Link
            href="/letter"
            className="font-semibold text-teal underline underline-offset-2"
          >
            Generate a fine-dispute letter →
          </Link>
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Step 2 — Go to the hearing, and bring the paper
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          At the hearing, the question is narrow: did you break the bylaw or
          rule, and did the strata follow its own procedure? Bring whatever
          shows what actually happened — photos, vet records for a pet, a
          noise log with dates and times, the registered bylaws themselves.
          After the hearing the strata must give you its decision in writing.
          If it fines you anyway, that written decision is the document your
          dispute turns on — keep it.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Step 3 — Check the limits and the bylaw itself
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          Even a properly heard fine fails if the amount or the bylaw is
          wrong:
        </p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            At most $200 per contravention of a bylaw, $50 per contravention
            of a rule, $1,000 per day for a short-term rental bylaw breach.
            For a continuing breach, a further fine at most every 7 days
            (daily for short-term rentals).
          </li>
          <li>
            Your strata&apos;s own bylaws may set lower amounts — check them;
            the Act sets the ceiling, not the amount.
          </li>
          <li>
            The bylaw must have been properly adopted — a 3/4 vote of owners
            — and filed at the Land Title Office (s. 128). A bylaw amendment
            has no effect until it is filed.
          </li>
          <li>
            A fine can&apos;t be put on a lien (s. 116(3)(c)) — if the
            strata threatens a lien over a fine, that is itself a sign the
            process has gone wrong.
          </li>
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Step 4 — The Civil Resolution Tribunal
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          If the strata won&apos;t back down, the Civil Resolution Tribunal
          hears most strata disputes in BC — including fines, and including a
          strata&apos;s failure to follow its own procedure. Everything is
          online:
        </p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            <strong>Solution Explorer</strong> — the CRT&apos;s free intake
            tool at civilresolutionbc.ca. It guides you through questions and
            produces a draft Dispute Notice.
          </li>
          <li>
            <strong>Dispute Notice</strong> — file it and pay the fee: $125
            online ($150 by email or mail) for a strata claim. The strata
            then has 14 days to respond.
          </li>
          <li>
            <strong>Negotiation</strong> — you and the strata message each
            other through the CRT portal to try to settle. You can settle and
            exit at any point.
          </li>
          <li>
            <strong>Facilitation</strong> — if negotiation fails, a CRT case
            manager (a trained mediator) joins the file to try to bridge the
            gap.
          </li>
          <li>
            <strong>Tribunal decision</strong> — if facilitation fails, a
            tribunal member decides on the evidence and written submissions.
            The decision is written, published and binding. A final decision
            costs $100.
          </li>
        </ul>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          A CRT decision is enforced by filing the order with the BC Supreme
          Court, which makes it a court judgment. Responding to a claim is
          free online.
        </p>
        <p className="mt-5">
          <Link
            href="/checker?situation=fines"
            className="font-semibold text-teal underline underline-offset-2"
          >
            Check your fine in the rights checker →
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
          before acting. In Ontario, condo corporations have no general power
          to fine — enforcement is by compliance orders and chargebacks of
          real costs.
        </p>
      </div>
    </div>
  );
}
