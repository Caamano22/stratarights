import Stripe from "stripe";

/**
 * Server-side Stripe wiring for the $15 Document Pack — a single
 * one-time payment, modelled on AskEmAll's Stripe setup but simpler:
 * there are no pre-created Stripe products or price ids. The Checkout
 * Session carries the price inline (price_data), so the ONLY
 * configuration is one environment variable:
 *
 *   STRIPE_SECRET_KEY — secret key (sandbox sk_test_… or live sk_live_…)
 *
 * When STRIPE_SECRET_KEY is absent the site runs exactly as before:
 * getStripe() returns null and the checkout route reports
 * "not configured" so the buy button falls back to its coming-soon
 * notice. No webhooks: the purchase is confirmed by retrieving the
 * Checkout Session server-side when Stripe redirects the buyer back
 * (see verifyPackCheckoutSession and /api/billing/confirm).
 */

export const PACK_PRICE_CENTS = 1500;
export const PACK_PRODUCT_NAME = "StrataRights Document Pack";

/** The Stripe client, or null when payments aren't configured yet. */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

/**
 * Canonical site origin for success/cancel URLs. NEXT_PUBLIC_SITE_URL
 * is the app's existing config (see app/layout.tsx); www.stratarights.ca
 * is the canonical host (the apex redirects to it), so normalize an
 * apex value to www.
 */
export function siteOrigin(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stratarights.ca";
  return raw
    .replace("://stratarights.ca", "://www.stratarights.ca")
    .replace(/\/+$/, "");
}

/**
 * Create a Checkout Session for the Document Pack. The price is inline
 * (price_data) — no Stripe dashboard setup beyond the secret key. The
 * session metadata is what /api/billing/confirm later checks before
 * granting anything, so a session from another Caamo Labs site (which
 * shares this Stripe account) can never unlock the pack here.
 * Caller checks config first.
 */
export async function createPackCheckoutSession(
  stripe: Stripe,
): Promise<Stripe.Checkout.Session> {
  const origin = siteOrigin();
  return stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "cad",
          unit_amount: PACK_PRICE_CENTS,
          product_data: { name: PACK_PRODUCT_NAME },
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/document-pack/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/document-pack`,
    metadata: { product: "document_pack", site: "stratarights" },
  });
}

/**
 * Retrieve a Checkout Session and confirm it is a completed, PAID
 * purchase of this site's Document Pack: status complete,
 * payment_status "paid", and the metadata stamped at creation
 * (product "document_pack", site "stratarights"). Returns false for
 * anything else — unknown session, still open, unpaid, or a session
 * belonging to a different product or site. This is the ONLY path that
 * grants the pack entitlement.
 */
export async function verifyPackCheckoutSession(
  sessionId: string,
): Promise<boolean> {
  const stripe = getStripe();
  if (!stripe) return false;

  let session: Stripe.Checkout.Session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId);
  } catch {
    return false;
  }

  if (session.status !== "complete") return false;
  if (session.payment_status !== "paid") return false;
  if (session.metadata?.product !== "document_pack") return false;
  if (session.metadata?.site !== "stratarights") return false;
  return true;
}
