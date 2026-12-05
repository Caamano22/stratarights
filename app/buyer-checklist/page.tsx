"use client";

import { useEffect, useState } from "react";
import { IconCheck } from "@/components/icons";
import { BUYER_CHECKLIST } from "@/lib/strata";

const STORAGE_KEY = "sr-buyer-checklist-v1";

/**
 * Buyer checklist. Progress is kept in this browser only
 * (localStorage) — nothing is sent anywhere.
 */
export default function BuyerChecklistPage() {
  const [done, setDone] = useState<boolean[]>(() =>
    BUYER_CHECKLIST.map(() => false),
  );
  const [loaded, setLoaded] = useState(false);

  // Load saved progress after mount: localStorage doesn't exist during
  // SSR, and reading it during render would mismatch the server HTML.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === BUYER_CHECKLIST.length) {
          setDone(parsed.map(Boolean));
        }
      }
    } catch {
      /* corrupted saved state — start fresh */
    }
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
      } catch {
        /* storage unavailable — progress just won't persist */
      }
    }
  }, [done, loaded]);

  const count = done.filter(Boolean).length;
  const pct = Math.round((count / BUYER_CHECKLIST.length) * 100);

  function toggle(i: number) {
    setDone((d) => d.map((v, idx) => (idx === i ? !v : v)));
  }

  function reset() {
    setDone(BUYER_CHECKLIST.map(() => false));
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Buyer checklist — before you remove subjects
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The documents that tell you what you&apos;re really buying. Get them,
        read them, and don&apos;t waive the condition until you have. Your
        progress is saved in this browser only.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-teal" aria-live="polite">
            {count} of {BUYER_CHECKLIST.length} done
          </p>
          {count > 0 && (
            <button
              type="button"
              onClick={reset}
              className="cursor-pointer rounded-full border border-line px-3 py-1.5 text-[13px] font-bold text-muted hover:border-teal hover:text-teal"
            >
              Start over
            </button>
          )}
        </div>
        <div
          className="mt-3 h-2.5 overflow-hidden rounded-full bg-stone-100"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Checklist progress"
        >
          <div
            className="h-full rounded-full bg-teal transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ul className="mt-4">
          {BUYER_CHECKLIST.map((item, i) => (
            <li key={i} className="border-t border-line first:border-t-0">
              <label className="flex cursor-pointer items-start gap-3 py-3.5">
                <input
                  type="checkbox"
                  checked={done[i]}
                  onChange={() => toggle(i)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#0e4a57]"
                />
                <span
                  className={`text-[15px] leading-relaxed ${
                    done[i] ? "text-muted line-through" : "text-ink"
                  }`}
                >
                  {item}
                </span>
              </label>
            </li>
          ))}
        </ul>

        {count === BUYER_CHECKLIST.length && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-900">
            <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
            All done. Get a lawyer to review the whole package before subjects
            come off — or get the $39 pre-purchase review, which flags the
            levies, disputes and red flags in plain language.
          </p>
        )}
      </div>

      <p className="mt-5 text-sm text-muted">
        General information, not legal advice. Certificate fees and deadlines
        differ by province — the amounts above are for British Columbia and
        Ontario.
      </p>
    </div>
  );
}
