"use client";

import { useState } from "react";
import { ProvincePicker } from "@/components/ProvincePicker";
import {
  calcLevy,
  formatMoney,
  type LevyResult,
  type ProvinceId,
} from "@/lib/strata";

export function LevyCalculatorTool({
  initialProvince,
}: {
  initialProvince: ProvinceId;
}) {
  const [province, setProvince] = useState<ProvinceId>(initialProvince);
  const [total, setTotal] = useState("250000");
  const [months, setMonths] = useState("12");
  const [unitEntitlement, setUnitEntitlement] = useState("95");
  const [totalUnitEntitlement, setTotalUnitEntitlement] = useState("9500");
  const [sharePct, setSharePct] = useState("1.0");
  const [result, setResult] = useState<LevyResult | null>(null);

  function onCalc() {
    const totalNum = parseFloat(total) || 0;
    const monthsNum = parseFloat(months) || 1;
    if (totalNum <= 0) {
      setResult(null);
      return;
    }
    if (province === "BC") {
      setResult(
        calcLevy({
          province,
          total: totalNum,
          months: monthsNum,
          unitEntitlement: parseFloat(unitEntitlement) || 0,
          totalUnitEntitlement: parseFloat(totalUnitEntitlement) || 0,
        }),
      );
    } else {
      setResult(
        calcLevy({
          province,
          total: totalNum,
          months: monthsNum,
          sharePct: parseFloat(sharePct) || 0,
        }),
      );
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
        Special levy calculator
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        A special levy is a one-time charge on top of your strata fees, for a
        stated purpose — a new roof, an elevator, a big repair. Your share
        follows your unit entitlement in BC, or your share of common expenses
        in Ontario.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <ProvincePicker value={province} onChange={setProvince} />
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="levy-total"
              className="mb-1.5 block text-[13px] font-bold text-muted"
            >
              Total levy the building is raising ($)
            </label>
            <input
              id="levy-total"
              type="number"
              min="0"
              inputMode="decimal"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
            />
          </div>
          <div>
            <label
              htmlFor="levy-months"
              className="mb-1.5 block text-[13px] font-bold text-muted"
            >
              Payable over (months)
            </label>
            <input
              id="levy-months"
              type="number"
              min="1"
              inputMode="numeric"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
              className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
            />
          </div>
          {province === "BC" ? (
            <>
              <div>
                <label
                  htmlFor="levy-ue"
                  className="mb-1.5 block text-[13px] font-bold text-muted"
                >
                  Your unit entitlement
                </label>
                <input
                  id="levy-ue"
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={unitEntitlement}
                  onChange={(e) => setUnitEntitlement(e.target.value)}
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
                />
              </div>
              <div>
                <label
                  htmlFor="levy-total-ue"
                  className="mb-1.5 block text-[13px] font-bold text-muted"
                >
                  Total unit entitlement of all lots
                </label>
                <input
                  id="levy-total-ue"
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={totalUnitEntitlement}
                  onChange={(e) => setTotalUnitEntitlement(e.target.value)}
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label
                  htmlFor="levy-share"
                  className="mb-1.5 block text-[13px] font-bold text-muted"
                >
                  Your share of common expenses (%)
                </label>
                <input
                  id="levy-share"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={sharePct}
                  onChange={(e) => setSharePct(e.target.value)}
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
                />
              </div>
              <div>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  Your share % is on your status certificate — it is your
                  unit&apos;s proportion of the corporation&apos;s common
                  expenses.
                </p>
              </div>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={onCalc}
          className="mt-6 cursor-pointer rounded-full bg-teal px-6 py-3 text-[15px] font-bold text-white hover:bg-teal-dark"
        >
          Work out my share
        </button>

        {result && (
          <div
            className="mt-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4"
            role="status"
          >
            <p className="text-[15px] leading-relaxed text-green-900">
              <strong className="text-lg">
                Your share: {formatMoney(result.share)}
              </strong>{" "}
              — {formatMoney(result.monthly)} a month over{" "}
              {months} month{Number(months) === 1 ? "" : "s"}.
            </p>
            <p className="mt-2 text-sm text-green-900/80">{result.method}</p>
            {province === "BC" ? (
              <p className="mt-3 text-sm leading-relaxed text-green-900/80">
                Before you pay: check the levy was approved by a 3/4 vote at a
                general meeting, and that the resolution states the purpose,
                the total, each lot&apos;s amount and the due dates. If it
                doesn&apos;t, ask for the resolution in writing. If the money
                collected isn&apos;t all used, the unused part must be returned
                to owners in proportion to what they paid.
              </p>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-green-900/80">
                Before you pay: check the board&apos;s resolution and the
                status certificate — what was approved, what it is for, and
                whether it was disclosed when you bought.
              </p>
            )}
          </div>
        )}

        <p className="mt-5 text-sm text-muted">
          {province === "BC"
            ? "BC: a levy shared by unit entitlement needs a 3/4 vote at an annual or special general meeting (Strata Property Act, s. 108). The resolution must state the purpose, the total, how shares are worked out, each lot's amount, and the due dates."
            : "Ontario: there is no BC-style special levy vote. The board sets the budget and owners pay common expenses by their unit's share. A large one-time charge is usually a special assessment added to your common expenses — check the status certificate and the board's resolution for what was approved and why."}{" "}
          General information, not legal advice.
        </p>
      </div>
    </div>
  );
}
