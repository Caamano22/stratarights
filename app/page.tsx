import type { Metadata } from "next";
import Link from "next/link";
import { HeroPicker } from "@/components/HeroPicker";
import { UpgradeButton } from "@/components/UpgradeButton";
import {
  IconCalculator,
  IconChecklist,
  IconLetter,
  IconRecords,
  IconShield,
  SituationIcon,
} from "@/components/icons";
import { FAQ, PROVINCES, SITUATIONS } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "BC Strata & Ontario Condo Rights | StrataRights",
};

const TOOLS = [
  {
    href: "/checker",
    icon: <IconShield className="h-6 w-6" />,
    title: "Can my strata do this?",
    body: "Pick your province, your role, and your situation. Get the rule in plain language, the deadline that matters, and what to do today.",
  },
  {
    href: "/levy-calculator",
    icon: <IconCalculator className="h-6 w-6" />,
    title: "Special levy calculator",
    body: "Enter the total levy and your share. It works out what you owe — and what it costs a month.",
  },
  {
    href: "/buyer-checklist",
    icon: <IconChecklist className="h-6 w-6" />,
    title: "Buyer checklist",
    body: "The documents that tell you what you're really buying — status certificate, minutes, depreciation report — before subjects come off.",
  },
  {
    href: "/reserve-fund",
    icon: <IconRecords className="h-6 w-6" />,
    title: "Reserve fund explainer",
    body: "How to read a depreciation report or a reserve fund study, what “healthy” looks like, and the red flags.",
  },
  {
    href: "/letter",
    icon: <IconLetter className="h-6 w-6" />,
    title: "Letter generator",
    body: "Dispute a fine, or ask for the records. Fill in the blanks and get a dated letter — the paper trail matters if this ever reaches the tribunal.",
  },
  {
    href: "/meetings",
    icon: <IconShield className="h-6 w-6" />,
    title: "Meeting guide",
    body: "AGMs, quorum, proxies, votes — the numbers that decide whether a meeting can happen at all, in BC and Ontario.",
  },
];

const GUIDES = [
  {
    href: "/can-my-strata-fine-me",
    title: "Can my strata fine me?",
    body: "BC can — up to $200 per bylaw breach — but only through the section 135 procedure. Ontario corporations have no general power to fine.",
  },
  {
    href: "/strata-special-levy-bc",
    title: "Special levy in BC",
    body: "The 3/4 vote, what the resolution must state, how your share is worked out, and what happens if you don't pay.",
  },
  {
    href: "/condo-status-certificate-ontario",
    title: "Ontario condo status certificate",
    body: "What it is, what it must contain, and what to check in it before subjects come off.",
  },
  {
    href: "/bc-strata-depreciation-report",
    title: "BC strata depreciation report",
    body: "What it contains, who can write it, what 'healthy' looks like, and the red flags.",
  },
  {
    href: "/dispute-strata-fine-bc",
    title: "How to dispute a strata fine in BC",
    body: "The section 135 steps, the hearing, and the Civil Resolution Tribunal if it fails.",
  },
  {
    href: "/bylaw-enforcement",
    title: "How bylaw enforcement is supposed to work",
    body: "For councils: the warnings, the hearing, and the fine limits that make a fine stand. For owners: the same checklist, to measure a fine against.",
  },
  {
    href: "/renting-out-your-unit",
    title: "Renting out your unit",
    body: "BC can't ban long-term rentals — but a Form K is still required. Ontario's section 83 notice is due within 10 days.",
  },
  {
    href: "/strata-insurance-deductible",
    title: "Who pays the insurance deductible?",
    body: "The building shares it first. When BC's section 158 or Ontario's section 105 can put it on one unit, and the proof each side needs.",
  },
];

const HOW_IT_WORKS = [
  {
    n: "01",
    title: "Pick your province",
    body: "British Columbia or Ontario for now. Every province works the same way, and the rest of Canada is being added.",
  },
  {
    n: "02",
    title: "Pick your situation",
    body: "Fines, pets, noise, parking, rentals, renovations, EV charging, short-term rentals, insurance, or records — the ten situations that come up most.",
  },
  {
    n: "03",
    title: "Get your rights and your next step",
    body: "The rule in plain language, the deadline that matters, and what to do today. Free, no account, no sign-up.",
  },
];

const COMPARISON: { label: string; bc: string; on: string }[] = [
  {
    label: "Can the building fine you?",
    bc: "Yes — up to $200 per bylaw breach ($50 per rule); $1,000/day for short-term rentals",
    on: "No general power to fine — compliance orders and chargebacks of real costs",
  },
  {
    label: "One-time extra charge",
    bc: "Special levy needs a 3/4 vote; your share follows unit entitlement",
    on: "No BC-style levy vote — a large charge is usually a special assessment added to common expenses",
  },
  {
    label: "Buyer certificate",
    bc: "Form B Information Certificate — within 1 week, max $35 + copying",
    on: "Status certificate — within 10 days, max $100 incl. tax",
  },
  {
    label: "Reserve fund report",
    bc: "Depreciation report every 5 years (5+ lots); CRF min. 10% of operating budget",
    on: "Reserve fund study — Class 1 within 1 year, updates every 3 years; Form 15 within 15 days",
  },
  {
    label: "Getting the records",
    bc: "Within 2 weeks (1 week for bylaws/rules); copies max $0.25/page",
    on: "Board answers within 30 days on the CAO form; core records free electronically",
  },
  {
    label: "Annual general meeting",
    bc: "Within 2 months after fiscal year-end; quorum 1/3 of votes",
    on: "Within 6 months after fiscal year-end; quorum 25% of units (15% third attempt)",
  },
  {
    label: "Tribunal",
    bc: "Civil Resolution Tribunal (CRT)",
    on: "Condominium Authority Tribunal (CAT)",
  },
];

const PRICING = [
  {
    name: "Free",
    price: "$0",
    per: "",
    hot: false,
    features: [
      "“Can my strata do this?” checker",
      "Special levy calculator",
      "Buyer checklist",
      "Reserve fund explainer",
      "Letter generator",
      "Meeting guide",
    ],
    cta: null as string | null,
  },
  {
    name: "Document pack",
    price: "$15",
    per: "one-time",
    hot: true,
    features: [
      "Special levy challenge letter",
      "Meeting requisition letter",
      "Both exclusive to the pack — the free generator doesn't make them",
      "A deadline checklist for every letter",
      "What to attach — and what to do if council says no",
      "Province-specific wording",
    ],
    cta: "Get the document pack",
    checkout: true,
  },
  {
    name: "Pre-purchase review",
    price: "$39",
    per: "one-time",
    hot: false,
    features: [
      "A human reads your status certificate / Form B",
      "Plus the minutes and the depreciation report / reserve fund study",
      "Flags the levies, disputes and red flags",
      "Plain-language summary before subjects come off",
    ],
    cta: "Get a pre-purchase review",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
            Strata &amp; condo tools for British Columbia &amp; Ontario
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-bold leading-[1.08] tracking-tight text-teal sm:text-6xl">
            Own your unit. Know your building.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            stratarights.ca turns strata and condo rules into plain language
            and practical next steps — for owners checking what the council
            can do, and for council and board members getting it right. Free
            to use. No account, no sign-up.
          </p>
          <div className="mt-8">
            <HeroPicker />
          </div>
          <p className="mt-6 text-sm text-muted">
            General information, not legal advice. Figures are the published
            limits, checked December 4, 2026 — confirm your situation with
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
            </a>
            .
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-teal">
          The tools
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Six free tools — for owners, for council and board members, and for
          buyers. Each one answers a question people actually ask when
          they&apos;re already in a dispute — or about to sign for the biggest
          purchase of their lives.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group rounded-2xl border border-line bg-white p-6 transition-colors hover:border-teal"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                {t.icon}
              </span>
              <h3 className="mt-4 text-lg font-bold text-teal group-hover:underline">
                {t.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                {t.body}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-teal">
            How it works
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {HOW_IT_WORKS.map((s) => (
              <div key={s.n}>
                <p className="font-display text-4xl font-bold text-accent">
                  {s.n}
                </p>
                <h3 className="mt-3 text-lg font-bold text-teal">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BC vs Ontario comparison */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-teal">
          British Columbia vs Ontario
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          The same situations, different rules — different Acts, different
          tribunals, different documents. The figures below are the published
          limits, checked December 4, 2026.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-line bg-teal-soft/60">
                <th scope="col" className="px-5 py-3.5 font-bold text-teal">
                  Rule
                </th>
                <th scope="col" className="px-5 py-3.5 font-bold text-teal">
                  British Columbia
                </th>
                <th scope="col" className="px-5 py-3.5 font-bold text-teal">
                  Ontario
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-0">
                  <th
                    scope="row"
                    className="px-5 py-3.5 align-top font-semibold text-ink"
                  >
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 align-top text-muted">{row.bc}</td>
                  <td className="px-5 py-3.5 align-top text-muted">{row.on}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          More provinces are coming. The tools are built so a new province is
          a data file, not a rebuild.
        </p>
      </section>

      {/* Common situations */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-teal">
            Common situations
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Start with what&apos;s happening. Each one opens the rights
            checker with the rule, the deadline, and what to do today.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITUATIONS.map((s) => (
              <Link
                key={s.id}
                href={`/checker?situation=${s.id}`}
                className="group rounded-2xl border border-line bg-bg p-5 transition-colors hover:border-teal hover:bg-white"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-soft text-teal">
                  <SituationIcon name={s.id} className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-bold text-teal group-hover:underline">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {s.short}
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-accent-dark">
                  Check your rights →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-teal">
          Frequently asked questions
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Plain answers to the questions that come up most. General
          information, not legal advice.
        </p>
        <div className="mt-8 space-y-3">
          {FAQ.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-white px-5 py-4"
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
      </section>

      {/* Guides */}
      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-teal">
            Guides
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Longer reads on the questions people search for — the same rules
            as the tools, with the detail. General information, not legal
            advice.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="group rounded-2xl border border-line bg-bg p-6 transition-colors hover:border-teal hover:bg-white"
              >
                <h3 className="text-lg font-bold text-teal group-hover:underline">
                  {g.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {g.body}
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-accent-dark">
                  Read the guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-line bg-white">
        <div className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-teal">
            What it costs
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            The tools are free. The documents are the paid part.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PRICING.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border bg-bg p-6 ${
                  tier.hot ? "border-2 border-teal" : "border-line"
                }`}
              >
                <h3 className="text-lg font-bold text-teal">{tier.name}</h3>
                <p className="mt-2">
                  <span className="font-display text-4xl font-bold text-teal">
                    {tier.price}
                  </span>{" "}
                  {tier.per && (
                    <span className="text-sm text-muted">{tier.per}</span>
                  )}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {tier.features.map((f) => (
                    <li key={f} className="border-t border-line pt-2">
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  {tier.cta ? (
                    <UpgradeButton checkout={tier.checkout ?? false}>
                      {tier.cta}
                    </UpgradeButton>
                  ) : (
                    <Link
                      href="/checker"
                      className="inline-block rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-dark"
                    >
                      Start free
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            The{" "}
            <Link
              href="/document-pack"
              className="font-semibold text-teal underline underline-offset-2"
            >
              document pack
            </Link>{" "}
            is a one-time $15 payment through Stripe. The
            pre-purchase review is coming soon — its button shows a notice
            instead of a payment form for now. The review is the stronger
            product here: a buyer about to
            spend $500,000+ on a condo will pay $39 for a second pair of eyes
            on the documents before the offer goes firm. Looking for tenancy
            answers?{" "}
            <a
              className="font-semibold text-teal underline underline-offset-2"
              href="https://www.rentalrights.ca"
              target="_blank"
              rel="noreferrer"
            >
              RentalRights (rentalrights.ca)
            </a>{" "}
            is the sister site.
          </p>
        </div>
      </section>
    </div>
  );
}
