import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { BuyerChecklistTool } from "@/components/BuyerChecklistTool";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  alternates: { canonical: "/buyer-checklist" },
  title: "Buying a Strata or Condo: Document Checklist",
  description:
    "The documents that tell you what you're really buying — the Form B or status certificate, the minutes, and the depreciation report or reserve fund study. Get them and read them before you remove subjects. Free. General information, not legal advice.",
};

export default function BuyerChecklistPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-teal">
            Watch: Buying a condo? Read the building first
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/buying-a-strata.mp4"
              poster="/videos/buying-a-strata-poster.jpg"
              label="Video: Buying a condo or strata? The building's paperwork matters more than the paint"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            In BC, order the Form B. In Ontario, the status certificate.
            Then read the minutes and check the reserve fund before you
            fall for the kitchen.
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
      <BuyerChecklistTool />
      <RelatedLinks
        links={[{ href: "/condo-status-certificate-ontario", label: "Ontario condo status certificate: what to check" }, { href: "/bc-strata-depreciation-report", label: "BC strata depreciation report" }, { href: "/strata-insurance-deductible", label: "Who pays the strata insurance deductible?" }]}
      />
    </>
  );
}
