import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GrantPack } from "@/components/GrantPack";
import { getStripe, verifyPackCheckoutSession } from "@/lib/stripe";
import { PACK_LETTER_TYPES } from "@/lib/strata";

export const metadata: Metadata = {
  // Post-checkout confirmation: never index it.
  robots: { index: false, follow: false },
  title: "Document pack — payment confirmed — stratarights.ca",
  description:
    "Your StrataRights document pack purchase confirmation. The special levy challenge and meeting requisition letters are unlocked in the letter generator.",
};

/**
 * Stripe Checkout lands here with ?session_id=… The session is
 * verified with Stripe on the server before anything is granted; the
 * grant itself (a cookie write) happens in /api/billing/confirm,
 * called by the GrantPack island, because Server Components can't set
 * cookies. If the session can't be verified, this page grants nothing
 * and says so.
 *
 * Cache Components are on in this app, so the part that reads
 * searchParams and calls Stripe lives behind a <Suspense> boundary
 * and streams in; the shell around it is static.
 */
export default function DocumentPackSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h1 className="font-display text-2xl font-bold tracking-tight text-teal">
              Confirming your purchase…
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Checking the result with Stripe — one moment.
            </p>
          </div>
        }
      >
        <DocumentPackSuccessResult searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function DocumentPackSuccessResult({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionId =
    typeof params.session_id === "string" ? params.session_id : null;

  const verified =
    sessionId && getStripe()
      ? await verifyPackCheckoutSession(sessionId)
      : false;

  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
      {verified && sessionId ? (
        <>
          <h1 className="font-display text-2xl font-bold tracking-tight text-teal">
            Payment confirmed — the pack is yours
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
            Stripe confirmed your purchase of the{" "}
            <b className="text-ink">StrataRights Document Pack</b>. The two
            pack-only letters are being unlocked in the letter generator
            for this browser now:
          </p>
          <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-muted">
            {PACK_LETTER_TYPES.map((t) => (
              <li key={t.id} className="border-t border-line pt-2">
                <Link
                  href={`/letter?type=${t.id}`}
                  className="font-bold text-accent-dark underline underline-offset-2 hover:text-teal"
                >
                  {t.title}
                </Link>{" "}
                — {t.short}
              </li>
            ))}
          </ul>
          <GrantPack sessionId={sessionId} />
        </>
      ) : (
        <>
          <h1 className="font-display text-2xl font-bold tracking-tight text-teal">
            We couldn&apos;t confirm your payment
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
            {sessionId
              ? "Stripe didn't confirm a completed payment for this checkout, so nothing has been unlocked. If you did complete checkout, wait a moment and refresh — confirmations can lag a few seconds. If you were charged and this keeps showing, your payment is safe with Stripe and can be sorted out from the receipt it emailed you."
              : "This page needs the checkout reference Stripe sends back after a purchase, and it wasn't in the link. If you just bought the pack, use the link from the checkout completion page or your Stripe receipt."}
          </p>
        </>
      )}

      <div className="mt-6">
        <Link
          href="/letter"
          className="inline-block rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-dark"
        >
          Go to the letter generator →
        </Link>{" "}
        <Link
          href="/document-pack"
          className="ml-2 inline-block rounded-full border border-teal/30 bg-white px-5 py-2.5 text-sm font-bold text-teal hover:border-teal"
        >
          Back to the document pack
        </Link>
      </div>
    </div>
  );
}
