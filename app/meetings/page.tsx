import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { VideoPlayer } from "@/components/VideoPlayer";
import { MEETINGS, PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/meetings" },
  title: "Strata AGM Guide: Quorum, Proxies & Votes",
  description:
    "AGMs, quorum, proxies and votes in British Columbia and Ontario — the numbers that decide whether a meeting can happen at all. Free. General information, not legal advice.",
};

export default function MeetingsPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-teal">
            Watch: Meetings are where the money decisions happen
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/meetings.mp4"
              poster="/videos/meetings-poster.jpg"
              label="Video: Strata meetings are where the money decisions happen — budgets, levies, bylaws"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Read the notice package, show up or send a proxy — and
            remember, owners can force a meeting of their own: 20% of the
            votes in BC, 15% of units in Ontario.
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
        Meeting guide — AGMs, quorum, proxies, votes
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The numbers that decide whether a meeting can happen at all — and
        whether the vote you lost was actually lost.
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
            {MEETINGS.map((row) => (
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

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-teal">
          Changes coming in Ontario
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            <strong>From December 31, 2026:</strong> requisitions follow a set
            procedure with a mandatory CAO form, and the board has 20 days to
            respond (O. Reg. 236/26).
          </li>
          <li>
            <strong>From July 1, 2027:</strong> the Condominium Authority
            Tribunal can hear disputes about requisitioning or calling
            owners&apos; meetings — including whether the corporation held a
            meeting it was required to hold, and whether the notices went out
            on time. It will not hear disputes about what happens at the
            meeting itself, or about advance voting, proxies or ballots. The
            most the CAT can award in compensation also rises from $25,000 to
            $50,000 on that date (O. Reg. 237/26).
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted">
          General information, not legal advice. Check your own bylaws /
          by-laws — they can change the defaults above. Confirm your situation
          with the{" "}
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
      <RelatedLinks
        links={[{ href: "/strata-agm-guide-bc", label: "BC strata AGM walkthrough: notice package, budget and prep" }, { href: "/strata-special-levy-bc", label: "BC strata special levy: the vote and your share" }, { href: "/bylaw-enforcement", label: "Strata bylaw enforcement" }, { href: "/checker", label: "Strata rules checker" }]}
      />
    </>
  );
}
