"use client";

import { useState } from "react";

/**
 * Paid-tier button. With `checkout` set (the $15 Document Pack), it
 * POSTs to /api/checkout and redirects the browser to the Stripe
 * Checkout Session it returns; when payments aren't configured yet
 * (the API answers 503 "not_configured") it falls back to the honest
 * "coming soon" notice — the behaviour this button had before Stripe
 * was connected — instead of an error.
 *
 * Without `checkout` (the $39 pre-purchase review, not yet on sale),
 * clicking shows the coming-soon notice, exactly as before.
 */
export function UpgradeButton({
  children,
  className = "",
  checkout = false,
}: {
  children: React.ReactNode;
  className?: string;
  checkout?: boolean;
}) {
  const [showNotice, setShowNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function startCheckout() {
    if (!checkout) {
      setShowNotice(true);
      return;
    }
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json().catch(() => null);
      if (res.ok && typeof data?.url === "string") {
        window.location.assign(data.url);
        return;
      }
      if (data?.code === "not_configured") {
        setShowNotice(true);
      } else {
        setError(
          typeof data?.error === "string"
            ? data.error
            : "Checkout couldn't start — please try again.",
        );
      }
    } catch {
      setError("Checkout couldn't start — please try again.");
    }
    setBusy(false);
  }

  return (
    <span className="block">
      <button
        type="button"
        onClick={startCheckout}
        disabled={busy}
        className={`cursor-pointer rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-dark disabled:cursor-wait disabled:opacity-70 ${className}`}
      >
        {busy ? "Taking you to checkout…" : children}
      </button>
      {showNotice && (
        <span className="mt-2 block rounded-lg bg-accent-soft px-3 py-2 text-[13px] leading-snug text-amber-900">
          Checkout is coming soon — payments aren&apos;t wired up yet (Stripe
          is still to be connected). Nothing has been charged.
        </span>
      )}
      {error && (
        <span
          role="alert"
          className="mt-2 block rounded-lg bg-accent-soft px-3 py-2 text-[13px] leading-snug text-amber-900"
        >
          {error}
        </span>
      )}
    </span>
  );
}
