"use client";

import { useEffect, useMemo, useState } from "react";
import {
  buildLetter,
  buildPackLetter,
  LETTER_TYPES,
  PACK_LETTER_TYPES,
  type LetterType,
  type PackLetterType,
} from "@/lib/strata";

type AnyLetterType = LetterType | PackLetterType;

function isPackType(t: AnyLetterType): t is PackLetterType {
  return PACK_LETTER_TYPES.some((p) => p.id === t);
}

/**
 * Letter generator. Fields are blank by default (no pre-filled personal
 * details) and the letter previews live as you type.
 *
 * The two pack-only letter types (special levy challenge, meeting
 * requisition — each in a BC and an Ontario variant) appear in the
 * type list only when `hasPack` is set. That flag is decided
 * server-side from the signed sr_ent entitlement cookie (see
 * app/letter/page.tsx and lib/entitlements.ts) and passed down here —
 * it is never derived from client state. `initialType` preselects a
 * letter (e.g. from the /document-pack/success links); a pack type is
 * honoured only when the visitor actually owns the pack.
 */
export function LetterTool({
  hasPack = false,
  initialType,
}: {
  hasPack?: boolean;
  initialType?: string;
}) {
  const [type, setType] = useState<AnyLetterType>(() => {
    if (
      initialType &&
      LETTER_TYPES.some((t) => t.id === initialType)
    ) {
      return initialType as LetterType;
    }
    if (hasPack && initialType && isPackType(initialType as AnyLetterType)) {
      return initialType as PackLetterType;
    }
    return "fine";
  });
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

  const letter = useMemo(() => {
    if (!today) return "";
    const fields = { name, corporation, unit, detail, date: today };
    return isPackType(type)
      ? buildPackLetter(type, fields)
      : buildLetter(type, fields);
  }, [type, name, corporation, unit, detail, today]);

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
      : type === "levy-bc"
        ? "Details of the levy"
        : type === "levy-on"
          ? "Details of the assessment"
          : type === "meeting-bc" || type === "meeting-on"
            ? "Business to be discussed at the meeting"
            : "Records you are asking for";

  const detailPlaceholder =
    type === "fine"
      ? "e.g. Fine of $200 dated December 1, 2026, for an alleged noise bylaw breach on November 28, 2026."
      : type === "levy-bc"
        ? "e.g. Special levy of $4,850 for roof replacement, approved at the AGM on November 12, 2026, payable January 15, 2027."
        : type === "levy-on"
          ? "e.g. Special assessment of $4,850 for roof replacement, added to my common expenses starting January 2027."
          : type === "meeting-bc" || type === "meeting-on"
            ? "e.g. To review the proposed hallway renovation contract and the 2027 operating budget."
            : "e.g. The minutes of the last 12 months, the current budget, and the most recent depreciation report / reserve fund study.";

  const typeOptions = hasPack
    ? [...LETTER_TYPES, ...PACK_LETTER_TYPES]
    : LETTER_TYPES;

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
                onChange={(e) => setType(e.target.value as AnyLetterType)}
                className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base"
              >
                {typeOptions.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-sm text-muted">
                {typeOptions.find((t) => t.id === type)?.short}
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
            {hasPack ? (
              <>
                Draft wording — your document pack letters are in the list
                above, including the special levy challenge and meeting
                requisition. The pack&apos;s deadline checklists are on the{" "}
                <a
                  href="/document-pack"
                  className="font-bold text-accent-dark underline underline-offset-2 hover:text-teal"
                >
                  document pack page
                </a>
                . General information, not legal advice.
              </>
            ) : (
              <>
                Draft wording — the document pack adds the special levy
                challenge and meeting requisition letters, plus a deadline
                checklist for every letter, with province-specific wording.
                General information, not legal advice.
              </>
            )}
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
