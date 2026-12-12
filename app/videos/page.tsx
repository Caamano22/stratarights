import Link from "next/link";
import type { Metadata } from "next";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  alternates: { canonical: "/videos" },
  title: "BC Strata & Ontario Condo Rights Videos",
  description:
    "Short videos that explain your strata and condo rights in plain language — BC and Ontario. Watch a rule in under a minute, then use the tool it points to. General information, not legal advice.",
};

const VIDEOS = [
  {
    slug: "insurance-deductible",
    title: "Your dishwasher hose broke. Who pays the deductible?",
    description:
      "You did nothing wrong — can you still owe the building's insurance deductible? Sometimes, yes. In BC, the deductible is a common expense first, but the strata can recover it from an owner responsible for the loss, even without negligence. In Ontario, it is generally the lesser of the repair cost and the deductible when someone in the unit caused the damage, and a by-law can extend the circumstances. Either way, check your condo policy, the building's deductible and bylaws, and the cause report and amount.",
    duration: "0:40",
    src: "/videos/insurance-deductible.mp4",
    poster: "/videos/insurance-deductible-poster.jpg",
    ctaHref: "/strata-insurance-deductible",
    ctaLabel: "Read the deductible guide",
  },
  {
    slug: "meetings",
    title: "Meetings are where the money decisions happen",
    description:
      "Budgets, levies, bylaws — they're all decided in that room. Skip the meeting and other people spend your money. Read the notice package before you go, and if you can't be there, send a proxy: an empty chair votes yes to whatever the room decides. And you don't have to wait for the annual meeting — in BC, owners with twenty percent of the votes can demand a special meeting in writing; in Ontario, fifteen percent of owners can requisition one.",
    duration: "0:35",
    src: "/videos/meetings.mp4",
    poster: "/videos/meetings-poster.jpg",
    ctaHref: "/meetings",
    ctaLabel: "Read the meeting guide",
  },
  {
    slug: "writing-to-council",
    title: "The letter is what counts",
    description:
      "Arguing in the hallway gets you nowhere. Put it in writing: the date, the bylaw, the facts, and exactly what you're asking for. In BC, a written request can trigger a hearing with council. In Ontario, records requests and meeting requisitions all start on paper too. A calm, clear letter is the paper trail you need if it ever goes further.",
    duration: "0:32",
    src: "/videos/writing-to-council.mp4",
    poster: "/videos/writing-to-council-poster.jpg",
    ctaHref: "/letter",
    ctaLabel: "Write your letter",
  },
  {
    slug: "reserve-fund",
    title: "Is your building saving enough?",
    description:
      "Your strata's roof, elevators, and parkade won't last forever — who's saving for them? In BC, your strata must get a depreciation report every five years, and at least ten percent of the budget must go into the reserve fund. In Ontario, it's called a reserve fund study, updated every three years. Read yours: if the fund is behind the report, a special levy is likely in your future.",
    duration: "0:34",
    src: "/videos/reserve-fund.mp4",
    poster: "/videos/reserve-fund-poster.jpg",
    ctaHref: "/reserve-fund",
    ctaLabel: "Read the reserve fund explainer",
  },
  {
    slug: "buying-a-strata",
    title: "Buying a condo? The paperwork matters more than the paint",
    description:
      "In BC, order the Form B information certificate — it shows the fees, the debts, and what's coming. In Ontario, it's the status certificate — same idea, and it legally binds the corporation. Either way, read the minutes, check the reserve fund, and look for a special levy hiding in the future. A cheap unit in a sick building is no bargain.",
    duration: "0:36",
    src: "/videos/buying-a-strata.mp4",
    poster: "/videos/buying-a-strata-poster.jpg",
    ctaHref: "/buyer-checklist",
    ctaLabel: "Run the buyer checklist",
  },
  {
    slug: "special-levy",
    title: "A special levy lands in your mailbox",
    description:
      "In BC, a special levy only stands if the owners voted for it — it needs a three-quarter vote. If it passed, you have to pay; ignore it, and the strata can put a lien on your unit. In Ontario, boards can levy a special assessment without a vote — so your protection is asking exactly what the money is for. Either way, check the math before you pay.",
    duration: "0:38",
    src: "/videos/special-levy.mp4",
    poster: "/videos/special-levy-poster.jpg",
    ctaHref: "/levy-calculator",
    ctaLabel: "Run your share",
  },
  {
    slug: "can-strata-fine-me",
    title: "Can your strata fine me?",
    description:
      "In BC, yes — but a fine is capped at $200 for breaking a bylaw and $50 for breaking a rule, and they can't fine you at all until they've put the complaint in writing and given you a chance to respond. Skip those steps, and the fine doesn't stand. In Ontario, condo boards can't fine you at all — they have to use a compliance process instead.",
    duration: "0:35",
    src: "/videos/can-strata-fine-me.mp4",
    poster: "/videos/can-strata-fine-me-poster.jpg",
    ctaHref: "/checker",
    ctaLabel: "Check your situation",
  },
];

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Videos
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Short videos that explain your rights in plain language. New ones
        are added here first.
      </p>
      <div className="mt-8 grid gap-4">
        {VIDEOS.map((v) => (
          <article
            key={v.slug}
            className="rounded-2xl border border-line bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="mx-auto w-full max-w-[260px] shrink-0 sm:mx-0">
                <VideoPlayer
                  src={v.src}
                  poster={v.poster}
                  label={`Video: ${v.title}`}
                />
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
                  {v.duration}
                </p>
                <h2 className="mt-2 text-xl font-bold text-teal">
                  {v.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {v.description}
                </p>
                <p className="mt-4 text-sm">
                  <Link
                    href={v.ctaHref}
                    className="font-bold text-accent-dark underline underline-offset-2 hover:text-teal"
                  >
                    {v.ctaLabel} →
                  </Link>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        General information only, not legal advice.
      </p>
    </div>
  );
}
