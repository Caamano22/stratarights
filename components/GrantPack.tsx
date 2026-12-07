"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Client island on /document-pack/success. Cookies can only be set in
 * a Route Handler, so after Stripe redirects the buyer back here, this
 * calls /api/billing/confirm — which re-verifies the session with
 * Stripe server-side and only then grants the pack entitlement cookie.
 * Granting is idempotent per session, so a refresh never re-grants.
 */
type State =
  | { status: "working" }
  | { status: "done" }
  | { status: "failed"; message: string };

export function GrantPack({ sessionId }: { sessionId: string }) {
  const [state, setState] = useState<State>({ status: "working" });
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    fetch("/api/billing/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (res.ok && data?.ok) {
          setState({ status: "done" });
        } else {
          setState({
            status: "failed",
            message:
              typeof data?.error === "string"
                ? data.error
                : "We couldn't confirm your payment.",
          });
        }
      })
      .catch(() => {
        setState({
          status: "failed",
          message: "Couldn't reach the server to activate your purchase.",
        });
      });
  }, [sessionId]);

  if (state.status === "working") {
    return (
      <p className="mt-4 rounded-lg bg-accent-soft px-3 py-2 text-sm leading-snug text-amber-900">
        Unlocking the document pack on this browser…
      </p>
    );
  }

  if (state.status === "failed") {
    return (
      <p
        role="alert"
        className="mt-4 rounded-lg bg-accent-soft px-3 py-2 text-sm leading-snug text-amber-900"
      >
        {state.message}
      </p>
    );
  }

  return (
    <div className="mt-4 rounded-lg bg-teal px-3 py-2.5 text-sm leading-snug text-white">
      <p>
        <b>The document pack is unlocked on this browser.</b> The special
        levy challenge and meeting requisition letters are now in the
        letter generator.
      </p>
      <p className="mt-1.5 text-[13px]">
        Heads-up: StrataRights has no accounts yet, so the pack lives in
        this browser — it doesn&apos;t follow you to another device, and
        clearing cookies clears it.
      </p>
    </div>
  );
}
