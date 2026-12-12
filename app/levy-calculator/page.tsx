import { Suspense } from "react";
import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { LevyCalculatorTool } from "@/components/LevyCalculatorTool";
import { VideoPlayer } from "@/components/VideoPlayer";
import type { ProvinceId } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/levy-calculator" },
  title: "BC Special Levy Calculator — Work Out Your Share",
  description:
    "Work out your share of a special levy: by unit entitlement in British Columbia, or by your share of common expenses in Ontario. Free. General information, not legal advice.",
};

function isProvince(v: string | undefined): v is ProvinceId {
  return v === "BC" || v === "ON";
}

async function CalculatorLoader({
  searchParams,
}: {
  searchParams: Promise<{ province?: string }>;
}) {
  const params = await searchParams;
  return (
    <LevyCalculatorTool
      initialProvince={isProvince(params.province) ? params.province : "BC"}
    />
  );
}

export default function LevyCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ province?: string }>;
}) {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-teal">
            Watch: A special levy lands in your mailbox
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/special-levy.mp4"
              poster="/videos/special-levy-poster.jpg"
              label="Video: Your strata is charging you a special levy — can they do that?"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            In BC a special levy needs a three-quarter vote of owners.
            Ignore one that passed, and the strata can put a lien on your
            unit.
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
            <p className="text-muted">Loading the levy calculator…</p>
          </div>
        }
      >
        <CalculatorLoader searchParams={searchParams} />
      </Suspense>
      <RelatedLinks
        links={[{ href: "/strata-special-levy-bc", label: "BC strata special levy: the vote and your share" }, { href: "/bc-strata-depreciation-report", label: "BC strata depreciation report" }, { href: "/reserve-fund", label: "How to read a reserve fund report" }]}
      />
    </>
  );
}
