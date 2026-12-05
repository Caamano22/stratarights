import Link from "next/link";
import type { Metadata } from "next";
import { LetterTool } from "@/components/LetterTool";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Letter generator — stratarights.ca",
  description:
    "Write a dated, keep-a-copy letter to your strata council or condo board — dispute a fine or request records, citing the section and deadline for BC or Ontario. Free. General information, not legal advice.",
};

export default function LetterPage() {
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
      <LetterTool />
    </>
  );
}
