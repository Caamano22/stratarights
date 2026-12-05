"use client";

import { useEffect, useMemo, useState } from "react";
import { buildLetter, LETTER_TYPES, type LetterType } from "@/lib/strata";

/**
 * Letter generator. Fields are blank by default (no pre-filled personal
 * details) and the letter previews live as you type.
 */
export function LetterTool() {
  const [type, setType] = useState<LetterType>("fine");
  const [name, setName] = useState("");
  const [corporation, setCorporation] = useState("");
  const [unit, setUnit] = useState("");
  const [detail, setDetail] = useState("");
  const [copied, setCopied] = useState(false);
  // The letter is dated "today" — read the date on mount only, so the
  // page can prerender without an unstable value (Next.js blocks
  // `new Date()` during prerendering).
  const [today, setToday] = useState<Date | null>(null);
  // Reading the current date once, on mount, is the point here.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setToday(new Date());
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const letter = useMemo(
    () =>
      today
        ? buildLetter(type, {
            name,
            corporation,
            unit,
            detail,
            date: today,
          })
        : "",
    [type, name, corporation, unit, detail, today],
  );

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const detailLabel =
    type === "fine"
      ? "Details of the fine"
      : "Records you are asking for";

  const detailPlaceholder =
    type === "fine"
      ? "e.g. Fine of $200 dated December 1, 2026, for an alleged noise bylaw breach on November 28, 2026."
      : "e.g. The minutes of the last 12 months, the current budget, and the most recent depreciation report / reserve fund study.";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Letter generator
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Fill in the blanks. It writes a dated, keep-a-copy letter — the paper
        trail matters if this ever reaches the tribunal. Nothing you type is
        sent or stored anywhere; the letter is generated in your browser.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="l-type"
                className="mb-1.5 block text-[13px] font-bold text-muted"
              >
                What do you need?
              </label>
              <select
                id="l-type"
                value={type}
                onChange={(e) => setType(e.target.value as LetterType)}
                className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base"
              >
                {LETTER_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-sm text-muted">
                {LETTER_TYPES.find((t) => t.id === type)?.short}
              </p>
            </div>
            <div>
              <label
                htmlFor="l-name"
                className="mb-1.5 block text-[13px] font-bold text-muted"
              >
                Your name
              </label>
              <input
                id="l-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
            <div>
              <label
                htmlFor="l-corp"
                className="mb-1.5 block text-[13px] font-bold text-muted"
              >
                Strata / condo corporation
              </label>
              <input
                id="l-corp"
                type="text"
                value={corporation}
                onChange={(e) => setCorporation(e.target.value)}
                placeholder="e.g. The Owners, Strata Plan EPS 1234"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
            <div>
              <label
                htmlFor="l-unit"
                className="mb-1.5 block text-[13px] font-bold text-muted"
              >
                Unit / strata lot
              </label>
              <input
                id="l-unit"
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="e.g. Unit 405"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
            <div>
              <label
                htmlFor="l-detail"
                className="mb-1.5 block text-[13px] font-bold text-muted"
              >
                {detailLabel}
              </label>
              <textarea
                id="l-detail"
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder={detailPlaceholder}
                rows={4}
                className="w-full resize-y rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
          </div>
          <p className="mt-5 text-sm text-muted">
            Draft wording — the document pack adds the special levy
            challenge and meeting requisition letters, plus a deadline
            checklist for every letter, with province-specific wording.
            General information, not legal advice.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
            Your letter
          </h2>
          <pre className="mt-3 min-h-64 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line bg-bg p-4 font-sans text-sm leading-relaxed text-ink">
            {letter || "Fill in the form — your letter will appear here."}
          </pre>
          <button
            type="button"
            onClick={copyLetter}
            className="mt-4 cursor-pointer rounded-full border border-teal/30 bg-white px-5 py-2.5 text-sm font-bold text-teal hover:border-teal"
          >
            {copied ? "Copied to clipboard" : "Copy letter"}
          </button>
          <p className="mt-3 text-sm text-muted">
            Send it by email so you have a dated copy, and keep the reply. If
            the fine stands or the records don&apos;t come, the rights checker
            explains the next step for your province.
          </p>
        </div>
      </div>
    </div>
  );
}
