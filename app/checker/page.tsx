import { Suspense } from "react";
import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { CheckerTool } from "@/components/CheckerTool";
import { VideoPlayer } from "@/components/VideoPlayer";
import {
  SITUATIONS,
  type ProvinceId,
  type SituationId,
} from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/checker" },
  title: "Strata Rules in BC: Can My Strata Do This?",
  description:
    "Check the strata rules in BC and condo rules in Ontario — fines, pets, noise, parking, rentals, renovations, records — in plain language, with the deadline and your next step. Free.",
};

function isSituation(v: string | undefined): v is SituationId {
  return !!v && SITUATIONS.some((s) => s.id === v);
}

function isProvince(v: string | undefined): v is ProvinceId {
  return v === "BC" || v === "ON";
}

async function CheckerLoader({
  searchParams,
}: {
  searchParams: Promise<{ province?: string; situation?: string }>;
}) {
  const params = await searchParams;
  return (
    <CheckerTool
      initialProvince={isProvince(params.province) ? params.province : "BC"}
      initialSituation={
        isSituation(params.situation) ? params.situation : "fines"
      }
    />
  );
}

export default function CheckerPage({
  searchParams,
}: {
  searchParams: Promise<{ province?: string; situation?: string }>;
}) {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-teal">
            Watch: Can your strata fine you?
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/can-strata-fine-me.mp4"
              poster="/videos/can-strata-fine-me-poster.jpg"
              label="Video: Can your strata fine me?"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            In BC, fines are capped — $200 for a bylaw, $50 for a rule — and
            only after written notice and a chance to respond. In Ontario,
            boards can&apos;t fine at all.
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
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <p className="text-muted">Loading the rights checker…</p>
          </div>
        }
      >
        <CheckerLoader searchParams={searchParams} />
      </Suspense>
      <RelatedLinks
        links={[{ href: "/can-my-strata-fine-me", label: "Can my strata fine me in BC?" }, { href: "/bylaw-enforcement", label: "Strata bylaw enforcement in BC & Ontario" }, { href: "/renting-out-your-unit", label: "Renting out your strata or condo unit" }, { href: "/strata-insurance-deductible", label: "Who pays the strata insurance deductible?" }]}
      />
    </>
  );
}
