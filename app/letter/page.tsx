import { Suspense } from "react";
import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { LetterTool } from "@/components/LetterTool";
import { VideoPlayer } from "@/components/VideoPlayer";
import { getEntitlements, hasPack } from "@/lib/entitlements";

export const metadata: Metadata = {
  alternates: { canonical: "/letter" },
  title: "Letter to Strata Council Generator — Free",
  description:
    "Write a dated, keep-a-copy letter to your strata council or condo board — dispute a fine or request records, citing the section and deadline for BC or Ontario. Free. General information, not legal advice.",
};

export default function LetterPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-teal">
            Watch: The letter is what counts
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/writing-to-council.mp4"
              poster="/videos/writing-to-council-poster.jpg"
              label="Video: Arguing in the hallway gets you nowhere — with a strata, the letter is what counts"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Date, bylaw, facts, and exactly what you&apos;re asking for.
            In BC a written request can trigger a hearing; in Ontario,
            records and meetings start on paper too.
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
      <Suspense fallback={<LetterTool />}>
        <LetterToolSection searchParams={searchParams} />
      </Suspense>
      <RelatedLinks
        links={[{ href: "/dispute-strata-fine-bc", label: "How to dispute a strata fine in BC" }, { href: "/can-my-strata-fine-me", label: "Can my strata fine me?" }, { href: "/document-pack", label: "Strata & condo letter templates — the $15 document pack" }]}
      />
    </>
  );
}

/**
 * The entitlement check reads the signed sr_ent cookie, which is
 * request-time data — with Cache Components on, it lives behind the
 * Suspense boundary above so the rest of the page still prerenders.
 * The pack flag is decided here, on the server, and passed down to
 * the client tool; the tool never decides ownership itself.
 */
async function LetterToolSection({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const [ent, params] = await Promise.all([
    getEntitlements(),
    searchParams,
  ]);
  const type = typeof params.type === "string" ? params.type : undefined;
  return <LetterTool hasPack={hasPack(ent)} initialType={type} />;
}
