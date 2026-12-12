import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { VideoPlayer } from "@/components/VideoPlayer";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/strata-insurance-deductible" },
  title:
    "Who Pays the Strata Insurance Deductible?",
  description:
    "A leak starts in one unit and the building's insurer leaves a deductible. BC's section 158 and Ontario's section 105, what each policy covers, deductible by-laws, and the paper trail owners and councils or boards each need. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "It was an accident and I did nothing wrong. Can I still be responsible?",
    a: "In BC, possibly. The provincial government notes that court cases have found an owner responsible under section 158 even without fault or negligence — for example, where a dishwasher hose breaks early and floods common property and other lots. The facts and the bylaws still matter. In Ontario, section 105(2) needs an act or omission by the owner, a lessee, or someone residing in the unit with the owner's permission or knowledge, but a section 105(3) by-law can extend the circumstances. The Condominium Authority of Ontario warns that some by-laws cover situations where no one is directly at fault, so read the exact wording.",
  },
  {
    q: "Does my own condo policy automatically pay the building's deductible?",
    a: "No. It depends on your policy wording and limits. BC's government and the Condominium Authority of Ontario both suggest checking whether your own insurance covers the corporation's deductible, as well as contents, improvements, liability and living elsewhere after a loss. Tell your broker or insurer about a loss promptly, and compare your deductible coverage with the building's current deductible before there is a claim.",
  },
  {
    q: "Can council or the board just put the whole deductible on one unit?",
    a: "Not on a hunch. In BC, the default is a common expense, and section 158(2) preserves the strata's ability to sue an owner who is responsible for the loss; a deductible bylaw, if there is one, also has to fit the facts. In Ontario, section 105(2) is the lesser of the repair cost and the deductible limit, and any wider charge needs a by-law that actually covers the situation. Either way, the building should be able to show the cause, the policy, the claim and the amount — and the owner should be able to test each one.",
  },
];

export default function StrataInsuranceDeductiblePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Who pays the insurance deductible when damage starts in a unit?
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The building&apos;s policy and the owner&apos;s policy do different
        jobs, and the deductible sits in the gap between them. In both
        provinces the starting point is that everyone shares it. The hard
        question is when one unit can be made to carry it instead — and that
        turns on the Act, the building&apos;s documents, and proof of where
        the damage came from.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-teal">
          Watch: Your dishwasher hose broke. Who pays the deductible?
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/insurance-deductible.mp4"
            poster="/videos/insurance-deductible-poster.jpg"
            label="Video: Who pays the strata or condo insurance deductible when damage starts in a unit?"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          In BC the deductible is a common expense first, but the strata can
          recover it from an owner responsible for the loss — even without
          negligence. In Ontario it is generally the lesser of the repair
          cost and the deductible, and a by-law can extend the circumstances.
        </p>
        <p className="mt-2 text-sm">
          <Link
            href="/videos"
            className="font-bold text-accent-dark underline underline-offset-2 hover:text-teal"
          >
            See all videos →
          </Link>
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            British Columbia — common expense first, section 158 second
          </h2>
          <h3 className="mt-5 font-bold text-ink">What each policy is for</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              The strata must insure common property, common assets, the
              buildings on the strata plan, and fixtures the owner developer
              built or installed as part of the original construction
              (Strata Property Act, s. 149). The original-fixtures part does
              not apply to a bare land strata plan.
            </li>
            <li>
              That policy is not the owner&apos;s policy. BC&apos;s government
              says strata insurance does not cover personal liability,
              household contents, living elsewhere after a loss, or paying
              the strata&apos;s deductible. Section 161 leaves owners free to
              insure improvements, other fixtures, liability and gaps in the
              strata coverage.
            </li>
            <li>
              Council must review the insurance every year, report on it at
              the AGM, and tell owners and tenants as soon as feasible about
              a material change, including a deductible increase (s. 154).
              Owners can use that report to check their own limits.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            The deductible rule (s. 158)
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Subject to the regulations, paying a deductible on the
              strata&apos;s insurance is a common expense, contributed
              through strata fees (s. 158(1)). Unless it is recovered from
              someone, the building carries it.
            </li>
            <li>
              That does not limit the strata&apos;s capacity to sue an owner
              to recover the deductible if the owner is responsible for the
              loss or damage (s. 158(2)). Some stratas also have insurance
              deductible bylaws, so read the registered bylaws beside the
              Act.
            </li>
            <li>
              &ldquo;Responsible&rdquo; does not always mean negligent. The
              province notes that an owner can be responsible even if not at
              fault, such as a dishwasher hose that breaks early. That
              protects the other owners from every in-unit loss, but it does
              not remove the need to prove the source and the amount.
            </li>
            <li>
              No strata approval is required for a special levy or a
              contingency reserve fund expenditure to cover a deductible the
              strata must pay to repair or replace damaged property, unless
              the strata has decided not to repair or replace under s. 159
              (s. 158(3)).
            </li>
            <li>
              A deductible claim on its own is not in the list of amounts
              for which s. 116 allows a Certificate of Lien. If
              responsibility or the amount is disputed, strata claims can go
              to the Civil Resolution Tribunal or the courts.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">The paper trail</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Owners: stop the water, tell council and your own insurer
              promptly, photograph the source and damage, and ask for the
              adjuster&apos;s or contractor&apos;s cause report, the policy
              deductible, the claim amount and the bylaw relied on.
            </li>
            <li>
              Councils: keep the same file before asking one owner to pay —
              cause evidence, invoices, insurer letters, minutes and the
              exact legal basis. Apply the approach consistently, and tell
              the owner early rather than letting a ledger entry be the
              first notice.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=insurance"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check an insurance chargeback in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/letter"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Need the records? Use the free letter generator →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            Ontario — the standard unit, then section 105
          </h2>
          <h3 className="mt-5 font-bold text-ink">What each policy is for</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              The corporation must insure the units and common elements
              against major perils, which include fire and water escape, and
              any other perils the declaration or by-laws specify
              (Condominium Act, 1998, s. 99(1)–(2)). Subject to a reasonable
              deductible, the insurance covers replacement cost (s. 99(7)).
            </li>
            <li>
              Improvements to a unit are not included (s. 99(4)). What counts
              as an improvement is decided against the standard unit for
              that class of unit: the one in a by-law under clause 56(1)(h),
              or if there is no such by-law, the schedule mentioned in clause
              43(5)(h) (s. 99(5)–(6)).
            </li>
            <li>
              The Condominium Authority of Ontario says fixtures,
              furnishings, equipment and personal property are generally not
              part of a standard unit. Owners should insure contents,
              improvements and liability themselves, and check whether the
              governing documents require a policy.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            The deductible rule (s. 105)
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Subject to subsections (2) and (3), the part of a loss excluded
              by the corporation&apos;s deductible is a common expense
              (s. 105(1)).
            </li>
            <li>
              If an owner, the owner&apos;s lessee, or a person residing in
              the unit with the owner&apos;s permission or knowledge causes
              damage to the owner&apos;s unit through an act or omission, the
              lesser of the repair cost and the deductible limit is added to
              that unit&apos;s common expenses (s. 105(2)).
            </li>
            <li>
              A corporation may pass a by-law extending those circumstances
              if the damage to the unit was not caused by an act or omission
              of the corporation or its directors, officers, agents or
              employees (s. 105(3)). The CAO warns that some by-laws reach
              situations where no one is directly at fault. Boards should
              communicate that clearly; owners should read it before a loss,
              not after.
            </li>
            <li>
              The amount payable under section 105 or such a by-law is an
              insurable interest of the owner (s. 105(4)) — which is why an
              owner&apos;s policy may be able to cover it, depending on its
              wording and limits.
            </li>
            <li>
              Because the charge is added to common expenses, ignoring it is
              risky: the CAO notes that unpaid amounts can lead to a lien.
              A chargeback about repairs or damage is generally outside the
              Condominium Authority Tribunal&apos;s jurisdiction and belongs
              in private mediation or arbitration, or the Superior Court of
              Justice.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">The paper trail</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Owners: ask which subsection or by-law is being used, for the
              standard unit definition, the cause report, the repair cost
              and the deductible limit, and give the file to your own insurer
              promptly.
            </li>
            <li>
              Boards: the CAO says chargebacks should never come as a
              surprise. Communicate early, identify the Act provision or
              governing document, document the cause and the lesser-amount
              calculation, and keep the notices and invoices together.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=insurance"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check an insurance chargeback in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/buyer-checklist"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Buying? Check the insurance summary first →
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
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Official sources:{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/98043_09"
            target="_blank"
            rel="noreferrer"
          >
            BC Strata Property Act, Part 9
          </a>
          ,{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href="https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/strata-owner-and-tenant-insurance"
            target="_blank"
            rel="noreferrer"
          >
            BC strata owner and tenant insurance
          </a>
          ,{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href="https://www.ontario.ca/laws/statute/98c19#BK227"
            target="_blank"
            rel="noreferrer"
          >
            Ontario Condominium Act, 1998
          </a>
          , and the Condominium Authority of Ontario on{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href="https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/insurance/"
            target="_blank"
            rel="noreferrer"
          >
            insurance
          </a>{" "}
          and{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href="https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/chargebacks/"
            target="_blank"
            rel="noreferrer"
          >
            chargebacks
          </a>
          .
        </p>
        <p className="mt-4 text-sm text-muted">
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
