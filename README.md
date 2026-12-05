# StrataRights — stratarights.ca

Plain-language strata and condo tools for British Columbia and Ontario.
Sister site to [rentalrights.ca](https://rentalrights.ca).

**Live:** https://stratarights.ca (deploy pending)
**Stack:** Next.js 16 (App Router), TypeScript, Tailwind v4, Vercel Analytics.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Routes

| Route | What it does |
| --- | --- |
| `/` | Homepage — hero, province picker, six tool cards, BC vs Ontario comparison, FAQ, pricing |
| `/checker` | “Can my strata do this?” — province × role (owner / council-board) × 10 situations |
| `/levy-calculator` | Special levy calculator — BC by unit entitlement, Ontario by share of common expenses |
| `/buyer-checklist` | Pre-purchase checklist, progress saved in localStorage |
| `/reserve-fund` | BC depreciation report vs Ontario reserve fund study explainer + red flags |
| `/letter` | Letter generator — dispute a fine / request records (draft wording, live preview, copy) |
| `/meetings` | BC vs Ontario meeting guide — AGM timing, notice, quorum, votes, proxies |

Every page carries “General information, not legal advice” and names the
relevant tribunal (BC: Civil Resolution Tribunal; Ontario: Condominium
Authority Tribunal).

## Data — how to add a province

All strata facts live in one data file: `lib/strata.ts`, following the
`lib/provinces.ts` pattern from RentalRights. To add a province:

1. Add the province to the `Province` type in `lib/strata.ts`
   (`PROVINCES` map): `id`, `name`, `shortName`, `act`, `tribunal`,
   `tribunalShort`, `tribunalUrl`, `tribunalNote`, `certificate` (name,
   deadline, fee, note), `levy` (name, method, threshold, thresholdText),
   `reserveFund` (reportName, frequency, fundName, minimumText),
   `meeting` (agmDeadline, agmNotice, quorum, quorumText, votes,
   proxyText, requisitionText), and a `situations` entry for **every**
   `SituationId` in `SITUATIONS` — each with `intro`, `sections`,
   `deadline`, `ownerActions`, `councilActions`.
2. The checker, calculator, reserve-fund page, meetings page and sitemap
   pick the new province up automatically. The province picker and the
   levy calculator's BC/Ontario branch need a small update for a
   third levy method.
3. Add the province to the BC vs Ontario comparison table on the homepage
   (or generalise it), and update `app/sitemap.ts` if routes change.

**Facts rule:** include only facts verified against an official source
(BC gov / LTSA / CRT / CHOA; Ontario CAO / CAT / tribunalsontario.ca).
Anything unverified stays OUT, or is clearly hedged as “check the current
form” — never stated as settled law.

## Pricing

Display only — Free tools, Document pack $15, Pre-purchase review $39.
Paid buttons show “coming soon — checkout isn't connected yet”.
No payments are wired.

## SEO

- `app/sitemap.ts` — all routes at https://stratarights.ca, with a **fixed**
  `lastModified` date (2026-12-04). Do NOT use `new Date()` — the site has
  Cache Components enabled, which would make the sitemap dynamic instead of
  prerendered static.
- `app/robots.ts` — allow all, points to the sitemap.
- Vercel Analytics — `<Analytics />` in `app/layout.tsx`.

## Deploy

Vercel project `stratarights` under team Askemall, with
`NEXT_PUBLIC_SITE_URL=https://stratarights.ca`. Pushes to `main` on GitHub
(Caamano22/stratarights) auto-deploy. DNS (GoDaddy): A @ → Vercel IP,
CNAME www → Vercel; stratarights.com 308-redirects to stratarights.ca.
