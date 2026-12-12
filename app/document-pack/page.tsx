import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { UpgradeButton } from "@/components/UpgradeButton";
import { PACK_EXTRAS, PACK_LETTER_TYPES } from "@/lib/strata";
import { getEntitlements, hasPack } from "@/lib/entitlements";

export const metadata: Metadata = {
  alternates: { canonical: "/document-pack" },
  title: "Strata & Condo Letter Templates — $15 Document Pack",
  description:
    "Four letters for strata and condo owners in BC and Ontario — including the special levy challenge and meeting requisition letters the free generator doesn't make — each with a deadline checklist, an attachment list, and next steps if council says no. $15 one-time. General information, not legal advice.",
};

const EXTRA_SECTIONS: {
  key: "checklist" | "attach" | "ifNo";
  heading: string;
}[] = [
  { key: "checklist", heading: "Deadline checklist" },
  { key: "attach", heading: "What to attach" },
  { key: "ifNo", heading: "If they say no" },
];

export default function DocumentPackPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        The document pack
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Four letters, written for your province, plus the working notes the
        free generator doesn&apos;t give you: a deadline checklist for every
        letter, what to attach, and what to do if the council or board says
        no. One payment of $15 — no subscription.
      </p>
      <p className="mt-3 max-w-2xl text-muted">
        Two of the letters are only in the pack. The other two start from the
        free generator&apos;s letters, with the checklist and next steps
        added. Every letter is draft wording you check against your own
        documents before sending.
      </p>

      <div className="mt-8 grid gap-4">
        {PACK_EXTRAS.map((letter) => (
          <div
            key={letter.id}
            className="rounded-2xl border border-line bg-white p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-xl font-bold tracking-tight text-teal">
                {letter.title}
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  letter.packOnly
                    ? "bg-teal text-white"
                    : "bg-accent-soft text-amber-900"
                }`}
              >
                {letter.packOnly
                  ? "Pack only — not in the free generator"
                  : "In the pack with checklist & next steps"}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
              {letter.blurb}
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {EXTRA_SECTIONS.map((section) => (
                <div key={section.key}>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
                    {section.heading}
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                    {letter[section.key].map((item) => (
                      <li key={item} className="border-t border-line pt-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            Who it&apos;s for
          </h2>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
            <li className="border-t border-line pt-2">
              An owner who just got a fine, a levy notice, or a records runaround
              and wants the letter and the deadlines in one place.
            </li>
            <li className="border-t border-line pt-2">
              Owners organising a meeting — the requisition letter carries the
              signature block and the threshold for your province.
            </li>
            <li className="border-t border-line pt-2">
              Anyone in BC or Ontario. The wording, sections and tribunals are
              province-specific: CRT in BC, CAT in Ontario.
            </li>
          </ul>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Not sure yet? The fine dispute and records letters are free in the{" "}
            <Link
              href="/letter"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-teal"
            >
              letter generator
            </Link>{" "}
            — the pack adds the other two letters and the checklists.
          </p>
        </div>

        <Suspense fallback={<BuyCard />}>
          <PackPurchaseCard />
        </Suspense>
      </div>
    </div>
  );
}

function BuyCard() {
  return (
    <div className="rounded-2xl border-2 border-teal bg-bg p-6 sm:p-7">
      <h2 className="font-display text-xl font-bold tracking-tight text-teal">
        Get the pack
      </h2>
      <p className="mt-2">
        <span className="font-display text-4xl font-bold text-teal">$15</span>{" "}
        <span className="text-sm text-muted">one-time</span>
      </p>
      <ul className="mt-4 space-y-2 text-sm text-muted">
        <li className="border-t border-line pt-2">
          Special levy challenge letter (BC &amp; Ontario)
        </li>
        <li className="border-t border-line pt-2">
          Meeting requisition letter (BC &amp; Ontario)
        </li>
        <li className="border-t border-line pt-2">
          Fine dispute and records letters, with the extras added
        </li>
        <li className="border-t border-line pt-2">
          A deadline checklist, attachment list and next steps for every
          letter
        </li>
      </ul>
      <div className="mt-5">
        <UpgradeButton checkout>Get the document pack</UpgradeButton>
      </div>
      <p className="mt-4 text-sm text-muted">
        General information, not legal advice. If your dispute is worth
        real money, a lawyer&apos;s hour costs less than a lost levy.
      </p>
    </div>
  );
}

/**
 * The buy card, swapped for an owned state when the visitor's signed
 * sr_ent cookie says they already bought the pack. Reading the cookie
 * is request-time data, so with Cache Components on this lives behind
 * the Suspense boundary above (the buy card is the fallback — the
 * right default for everyone who hasn't bought).
 */
async function PackPurchaseCard() {
  const ent = await getEntitlements();
  if (!hasPack(ent)) return <BuyCard />;
  return (
    <div className="rounded-2xl border-2 border-teal bg-bg p-6 sm:p-7">
      <h2 className="font-display text-xl font-bold tracking-tight text-teal">
        You own the document pack
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        The pack is unlocked in this browser. The two pack-only letters
        are in the letter generator, ready to fill in:
      </p>
      <ul className="mt-4 space-y-2 text-sm text-muted">
        {PACK_LETTER_TYPES.map((t) => (
          <li key={t.id} className="border-t border-line pt-2">
            <Link
              href={`/letter?type=${t.id}`}
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-teal"
            >
              {t.title}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">
        The deadline checklists, attachment lists and next steps for all
        four letters are in the cards above. The pack lives in this
        browser — it doesn&apos;t follow you to another device, and
        clearing cookies clears it.
      </p>
      <p className="mt-4 text-sm text-muted">
        General information, not legal advice. If your dispute is worth
        real money, a lawyer&apos;s hour costs less than a lost levy.
      </p>
    </div>
  );
}
