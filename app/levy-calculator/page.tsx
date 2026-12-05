import { Suspense } from "react";
import type { Metadata } from "next";
import { LevyCalculatorTool } from "@/components/LevyCalculatorTool";
import type { ProvinceId } from "@/lib/strata";

export const metadata: Metadata = {
  title: "Special levy calculator — stratarights.ca",
  description:
    "Work out your share of a special levy: by unit entitlement in British Columbia, or by your share of common expenses in Ontario. Free. General information, not legal advice.",
};

function isProvince(v: string | undefined): v is ProvinceId {
  return v === "BC" || v === "ON";
}

async function CalculatorLoader({
  searchParams,
}: {
  searchParams: Promise<{ province?: string }>;
}) {
  const params = await searchParams;
  return (
    <LevyCalculatorTool
      initialProvince={isProvince(params.province) ? params.province : "BC"}
    />
  );
}

export default function LevyCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ province?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <p className="text-muted">Loading the levy calculator…</p>
        </div>
      }
    >
      <CalculatorLoader searchParams={searchParams} />
    </Suspense>
  );
}
