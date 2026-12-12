import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/strata-special-levy-bc" },
  title: "BC Strata Special Levy: The Vote and Your Share",
  description:
    "A BC special levy needs a 3/4 vote at a general meeting, and your share follows unit entitlement. What the resolution must state, what happens if you don't pay, and how to work out your share. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Do I have to pay a levy I voted against?",
    a: "Yes. A levy approved by a 3/4 vote applies to every lot, including owners who voted against it — the vote decides it for the whole building. What you can challenge is whether the vote and the resolution were done properly: the right notice, the right wording, and the resolution stating everything section 108 requires.",
  },
  {
    q: "Can the strata charge interest on a late levy?",
    a: "Only if a bylaw — or the wording of the levy resolution itself — sets an interest rate. The rate cannot exceed 10% per year, compounded annually (Strata Property Regulation, s. 6.8). Interest charged without that basis is not a fine, but it is also not payable — and any interest that is payable becomes part of the levy owed, including for lien purposes.",
  },
  {
    q: "What if the levy is for something I think is unnecessary?",
    a: "The levy still stands if the vote was proper — owners disagreeing with the project is what the vote is for. Your challenge is to the process, not the project: was the notice correct, did the resolution state the purpose, total, method, each lot's amount and the due dates, and was the 3/4 threshold actually met? If any of that is wrong, the Civil Resolution Tribunal hears levy disputes.",
  },
];

export default function StrataSpecialLevyBcPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Special levy in BC — the vote, your share, and what happens if you
        don&apos;t pay
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        A special levy is a one-off charge on top of your strata fees — for a
        roof, a parkade membrane, an elevator, a building-envelope repair.
        It is the number that turns a healthy-looking building into a
        five-figure bill, and it is decided by a vote you may not have
        attended. Here is how that vote works, how your share is worked out,
        and what the strata can do if you don&apos;t pay.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          The vote — a 3/4 vote at a general meeting
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            If the levy is shared by unit entitlement, it needs a 3/4 vote at
            an annual or special general meeting (Strata Property Act,
            s. 108(2)(a)). A 3/4 vote means 3/4 of the votes cast by eligible
            voters present or by proxy, excluding abstentions — not 3/4 of all
            owners.
          </li>
          <li>
            If the levy is shared on some other basis, the division must be
            fair — and it needs a unanimous vote (s. 108(2)(b)).
          </li>
          <li>
            Owners get at least 2 weeks&apos; written notice of the meeting,
            and the notice must state the resolution in the exact 3/4-vote
            wording the Act requires (s. 45).
          </li>
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          What the resolution must state (s. 108)
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          The resolution that approves a levy is not a vague promise — the Act
          says it must state, in writing:
        </p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>The purpose of the levy — what the money is for.</li>
          <li>The total amount being raised.</li>
          <li>How each lot&apos;s share is worked out.</li>
          <li>The amount each lot has to pay.</li>
          <li>The date or dates each lot&apos;s share is due.</li>
        </ul>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          If the resolution is missing any of that, the levy is challengeable.
          Ask for the resolution and the meeting minutes — they are strata
          records you have a right to see.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Your share — unit entitlement
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          In the usual case, your share is your unit entitlement divided by
          the total unit entitlement of all the lots, times the total levy:
        </p>
        <p className="mt-4 rounded-xl bg-teal-soft px-5 py-4 text-[15px] leading-relaxed text-teal">
          Your unit entitlement ÷ total unit entitlement × total levy = your
          share. Example: a $100,000 levy, your entitlement 95 of 9,500 total
          — your share is $1,000.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          If the money isn&apos;t all spent, the unused part must be returned
          to owners in proportion to what they paid — the strata can&apos;t
          keep a levy surplus for something else.
        </p>
        <p className="mt-5">
          <Link
            href="/levy-calculator"
            className="font-semibold text-teal underline underline-offset-2"
          >
            Work out your share in the levy calculator →
          </Link>
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          If you don&apos;t pay
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            Interest is only payable if a bylaw — or the wording of the levy
            resolution itself — sets a rate, and the rate cannot exceed 10%
            per year, compounded annually.
          </li>
          <li>
            An unpaid levy can be put on a lien. Under s. 116, the strata can
            register a Certificate of Lien (Form G) against your lot for an
            unpaid special levy — but first it must give you at least 2
            weeks&apos; written notice demanding payment and warning that a
            lien may be registered (s. 112). A lien cannot be registered for
            a fine.
          </li>
          <li>
            Once a lien is registered, the strata can apply to the Supreme
            Court for an order for the sale of the lot (s. 117). The strata
            has 2 years to collect money owed, under the Limitation Act.
          </li>
          <li>
            If you dispute the levy — the vote, the resolution, or the amount
            — the Civil Resolution Tribunal hears levy disputes. Put the
            dispute in writing first, and keep the resolution, the notice and
            the minutes.
          </li>
        </ul>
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
          before acting. In Ontario there is no BC-style levy vote — a large
          one-time charge is usually a special assessment added to your common
          expenses, so check the board&apos;s resolution and the status
          certificate.
        </p>
      </div>
    </div>
  );
}
