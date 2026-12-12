import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { VideoPlayer } from "@/components/VideoPlayer";
import { PROVINCES, RESERVE_FUND } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/reserve-fund" },
  title: "How to Read a Depreciation Report or Reserve Fund Study",
  description:
    "How to read a BC depreciation report or an Ontario reserve fund study, what “healthy” looks like, and the red flags. Free. General information, not legal advice.",
};

export default function ReserveFundPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-teal">
            Watch: Is your building saving enough?
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/reserve-fund.mp4"
              poster="/videos/reserve-fund-poster.jpg"
              label="Video: Your strata's roof, elevators, and parkade won't last forever — who's saving for them?"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            In BC, a depreciation report maps 30 years of big repairs. In
            Ontario, the reserve fund study does the same job. If the fund
            is behind, a levy is coming.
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
      </section>
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Reserve fund — how to read it
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The reserve fund is the building&apos;s savings for big repairs: roof,
        windows, elevators, parkade membranes, boilers. The report that plans
        it is different in each province — and it is the document that predicts
        your next special levy.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {([RESERVE_FUND.bc, RESERVE_FUND.on] as const).map((panel) => (
          <div
            key={panel.title}
            className="rounded-2xl border border-line bg-white p-6 sm:p-7"
          >
            <h2 className="font-display text-xl font-bold tracking-tight text-teal">
              {panel.title}
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
              {panel.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Red flags in either province
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          {RESERVE_FUND.redFlags.map((flag, i) => (
            <li key={i}>{flag}</li>
          ))}
        </ul>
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
          before acting. If you&apos;re buying, the $39 pre-purchase review
          reads the report for you and flags the levies and red flags in plain
          language.
        </p>
      </div>
    </div>
      <RelatedLinks
        links={[{ href: "/bc-strata-depreciation-report", label: "BC strata depreciation report: how to read it" }, { href: "/strata-special-levy-bc", label: "BC strata special levy" }, { href: "/levy-calculator", label: "Special levy calculator" }]}
      />
    </>
  );
}
