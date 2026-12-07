import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Paid entitlement for the $15 Document Pack, stored in an httpOnly
 * cookie because this app has no accounts and no database (same
 * approach as AskEmAll's entitlements). The payload is HMAC-signed
 * with the Stripe secret key, so a visitor can't mint themselves the
 * pack by hand-editing a cookie. Grants happen only in
 * /api/billing/confirm, after Stripe verifies the checkout session.
 *
 * Known v1 limits (same spirit as AskEmAll's):
 * - The entitlement lives in ONE browser. Paying on a phone doesn't
 *   unlock a laptop, and clearing cookies loses it — there is no
 *   account to restore it from yet.
 * - Rotating STRIPE_SECRET_KEY invalidates existing entitlement
 *   cookies, because the key is also the signing key.
 */

const COOKIE_NAME = "sr_ent";
// 400 days — the most browsers will store. The pack is a one-time
// purchase with no expiry, so the cookie is the entitlement.
const MAX_AGE = 60 * 60 * 24 * 400;
/** Checkout sessions already granted, kept to make granting idempotent. */
const MAX_SESSIONS = 25;

export interface Entitlements {
  /** True once a Document Pack purchase has been verified and granted. */
  pack: boolean;
  /** Checkout session ids already granted (idempotency). */
  sessions: string[];
}

// A factory, not a shared constant: grantPack() mutates the object
// it is given, so every caller must get a fresh empty entitlements
// object. Returning one shared EMPTY would let a grant on a warm
// server instance leak into later cookie-less requests.
function emptyEntitlements(): Entitlements {
  return {
    pack: false,
    sessions: [],
  };
}

function signingKey(): string | null {
  return process.env.STRIPE_SECRET_KEY ?? null;
}

function encode(ent: Entitlements, key: string): string {
  const payload = Buffer.from(JSON.stringify(ent), "utf8").toString(
    "base64url",
  );
  const sig = createHmac("sha256", key).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function decode(raw: string, key: string): Entitlements {
  const dot = raw.lastIndexOf(".");
  if (dot <= 0) return emptyEntitlements();
  const payload = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  const expected = createHmac("sha256", key)
    .update(payload)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return emptyEntitlements();
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as Entitlements;
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      typeof parsed.pack !== "boolean" ||
      !Array.isArray(parsed.sessions) ||
      !parsed.sessions.every((s) => typeof s === "string")
    ) {
      return emptyEntitlements();
    }
    return { pack: parsed.pack, sessions: parsed.sessions };
  } catch {
    return emptyEntitlements();
  }
}

export async function getEntitlements(): Promise<Entitlements> {
  // Always read the cookie store first, even when payments aren't
  // configured: touching the dynamic API is what makes callers behind
  // a Suspense boundary defer to request time under Cache Components.
  // Returning early on a missing key would let the build prerender an
  // entitlement check as "no pack" and serve that forever.
  const store = await cookies();
  const key = signingKey();
  if (!key) return emptyEntitlements();
  const raw = store.get(COOKIE_NAME)?.value;
  if (!raw) return emptyEntitlements();
  return decode(raw, key);
}

export async function setEntitlements(ent: Entitlements): Promise<void> {
  const key = signingKey();
  if (!key) return;
  const store = await cookies();
  store.set(COOKIE_NAME, encode(ent, key), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

/** Does this visitor own the Document Pack? */
export function hasPack(ent: Entitlements): boolean {
  return ent.pack;
}

/**
 * Apply a verified Document Pack purchase to an entitlement set.
 * Idempotent per checkout session: re-confirming the same session
 * changes nothing. Returns true when the pack was newly granted.
 */
export function grantPack(ent: Entitlements, sessionId: string): boolean {
  if (ent.sessions.includes(sessionId)) return false;
  ent.pack = true;
  ent.sessions = [...ent.sessions, sessionId].slice(-MAX_SESSIONS);
  return true;
}
