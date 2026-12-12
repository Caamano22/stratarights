import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/renting-out-your-unit" },
  title:
    "Renting Out Your Strata or Condo Unit in BC & Ontario",
  description:
    "You can rent out your unit in both provinces. In BC, rental-restriction bylaws have been invalid since November 24, 2022 — but a Form K is still required. In Ontario, the section 83 notice is due within 10 days. The rules and the paperwork. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "My BC strata's registered bylaws say rentals are banned. Do I have to follow them?",
    a: "No. Since November 24, 2022, a bylaw that restricts an owner's right to freely lease their strata lot is unenforceable (SPA s. 121). A rental-restriction bylaw still sitting in the registered bylaws has no effect, and no vote is needed to remove it — the legislation did it. If the strata tries to enforce one, point to s. 121 in writing, and dispute any fine at the Civil Resolution Tribunal.",
  },
  {
    q: "What is a Form K, and when do I give one?",
    a: "Form K — Notice of Tenant's Responsibilities — is the form you give the strata when you rent out your BC strata lot. It puts the tenancy on the strata's record and confirms your tenant is bound by the bylaws and rules. Give it when the unit is rented, and give your tenant a copy of the bylaws and rules as well — a tenant can't follow documents they've never seen.",
  },
  {
    q: "Can my Ontario condo board interview or approve my tenant?",
    a: "No. Section 83 of the Condominium Act, 1998 is a notice-and-registration system, not an approval system — the corporation has no power to approve or reject a tenant. Your obligation is the notice itself: within 10 days of the lease or renewal, tell the corporation the unit is leased, give the tenant's name and your address, provide a copy of the lease or the CAO's summary form, and give your tenant the declaration, by-laws and rules.",
  },
];

export default function RentingOutYourUnitPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Renting out your unit
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        You can rent out your strata or condo unit in both provinces — no
        board can simply say no. What differs is the paperwork: British
        Columbia scrapped rental bans entirely but still requires a form,
        while Ontario lets the corporation keep a record of every tenancy,
        on a 10-day clock.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            British Columbia — no rental bans, one form
          </h2>
          <h3 className="mt-5 font-bold text-ink">The ban is gone</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Since November 24, 2022 (Bill 44), a bylaw is unenforceable if
              it restricts an owner&apos;s right to freely lease their
              strata lot (SPA s. 121). The old exemption that allowed
              rental-restriction bylaws was repealed.
            </li>
            <li>
              Any rental-restriction bylaw still sitting in your
              building&apos;s registered bylaws has no effect. No strata
              bylaw change is needed — the legislation did it.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">What you still owe</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Give the strata a Form K — Notice of Tenant&apos;s
              Responsibilities — when you rent the unit out.
            </li>
            <li>
              Your tenant must comply with the bylaws and rules. Give them a
              copy — you remain the owner the strata deals with when
              something goes wrong.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            What the strata can still restrict
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Short-term rentals (Airbnb and similar) — bylaws banning or
              limiting them are still allowed, with fines up to $1,000 per
              day.
            </li>
            <li>
              Age — only a bylaw requiring one or more residents to be 55 or
              older (s. 123.1), with exemptions for caregivers, existing
              residents, children and younger spouses.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=rentals"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check your rental situation in the rights checker →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            Ontario — allowed, with a 10-day notice
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
            You can rent out your condo unit, and the corporation has no
            power to approve or reject your tenant. What it can do is keep a
            record of who lives in the building — and section 83 of the
            Condominium Act, 1998 puts that record on a deadline.
          </p>
          <h3 className="mt-5 font-bold text-ink">
            Tell the corporation — within 10 days (s. 83)
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Within 10 days of entering into a lease or a renewal: notify
              the corporation the unit is leased; give the tenant&apos;s
              name, your address, and a copy of the lease or renewal (or a
              summary on the CAO&apos;s prescribed form); and give the tenant
              a copy of the declaration, by-laws and rules.
            </li>
            <li>
              The same 10-day clock runs when a lease ends and is not
              renewed — notify the corporation in writing. The corporation
              keeps a record of the notices it receives.
            </li>
            <li>
              Don&apos;t want to share the full lease? Use the CAO&apos;s
              Summary of Lease or Renewal form instead.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            Your tenant is bound — and so are you
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Under s. 119, the corporation, directors, owners and occupiers
              must all comply with the Act, the declaration, the by-laws and
              the rules — your tenant included.
            </li>
            <li>
              If your tenant breaks a rule, the corporation can pursue
              compliance against the tenant — but cost chargebacks usually
              land on the unit, and therefore on you as the owner.
            </li>
            <li>
              Check the declaration for any leasing provisions before you
              sign a lease.
            </li>
          </ul>
          <p className="mt-5">
            <Link
              href="/checker?situation=rentals"
              className="font-semibold text-teal underline underline-offset-2"
            >
              Check your rental situation in the rights checker →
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
