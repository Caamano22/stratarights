import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { RelatedLinks } from "@/components/RelatedLinks";
import { PROVINCES } from "@/lib/strata";

export const metadata: Metadata = {
  alternates: { canonical: "/strata-agm-guide-bc" },
  title: "BC Strata AGM: Notice Package, Budget & Prep",
  description:
    "A British Columbia strata AGM from start to finish: the two-month deadline, two weeks' notice, the budget and financial statement, insurance and depreciation reports, 3/4 votes, proxies, quorum, and what to do if the meeting is late. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "When does a BC strata have to hold its AGM?",
    a: "No later than two months after the strata corporation's fiscal year end (Strata Property Act, s. 40). The only way around holding one is section 41: before that deadline, all eligible voters waive the meeting in writing and consent in writing to resolutions that approve the coming year's budget, elect a council by acclamation, and deal with any other business. If people share one vote for a lot, all of them must consent.",
  },
  {
    q: "Is two weeks' notice counted from the day the package is sent?",
    a: "Not always. Section 45 requires at least two weeks' written notice, but section 61(3) says a notice that is mailed, emailed, faxed, put under the door, put through a mail slot or in a mailbox, or left with an adult occupant is conclusively deemed to have been given four days after that is done. Councils should send the package early enough to cover those four days, and owners checking the dates should count from deemed delivery, not just the postmark. A winding-up resolution needs at least four weeks' notice.",
  },
  {
    q: "Does a 3/4 vote mean 3/4 of all owners?",
    a: "No. Under section 1, a 3/4 vote is at least 3/4 of the votes cast by eligible voters present in person or by proxy when the vote is taken, excluding abstentions. That is why turnout and proxies matter so much. An 80% vote and a unanimous vote are different: they are measured against all eligible voters.",
  },
  {
    q: "What if the AGM is late or the budget is voted down?",
    a: "If a fiscal year ends before a new budget is approved, owners keep paying the same monthly strata fees as under the previous budget, and operating spending is limited to the types and category maximums in that budget, apart from section 98 expenditures (s. 104). If a budget is not approved at the AGM, a new one must go to a special general meeting within 30 days, or a longer period approved by a 3/4 vote at the meeting. Owners holding at least 20% of the votes can also demand a special general meeting in writing under section 43.",
  },
];

const SECTIONS: { h: string; items: string[] }[] = [
  {
    h: "The deadline, and the one way around it",
    items: [
      "An annual general meeting must be held no later than two months after the strata corporation's fiscal year end (Strata Property Act, s. 40). Check your own fiscal year end rather than assuming December 31 — for stratas that do end the year in December, January and February are AGM season.",
      "Skipping the meeting takes more than a quiet council decision. Before the deadline, all eligible voters must waive the meeting in writing and consent in writing to resolutions approving the coming year's budget, electing a council by acclamation, and dealing with any other business (s. 41). Everyone sharing a lot's vote must consent.",
      "For councils, the practical lesson is to work backwards from the fiscal year end. For owners, it is to ask for the date in writing once the deadline is in sight, rather than waiting for rumours in the elevator.",
    ],
  },
  {
    h: "Notice: at least two weeks, plus the four-day rule",
    items: [
      "At least two weeks' written notice must go to every owner, every mortgagee who has given a Mortgagee's Request for Notification, and every tenant assigned a landlord's right to vote where the strata has been told of the assignment (s. 45). A meeting considering a winding-up resolution needs at least four weeks.",
      "Delivery method changes the count. A notice mailed, emailed, faxed, put under the door, put through a mail slot or in a mailbox, or left with an adult occupant is conclusively deemed given four days later (s. 61(3)). Sending exactly two weeks ahead can therefore be too late.",
      "A reasonable attempt matters too: failure to give proper notice to someone entitled to it does not invalidate a vote if the strata made a reasonable attempt to give notice as required (s. 47). That protects a volunteer council from one bad address, but it is not a reason to be casual about the package.",
    ],
  },
  {
    h: "What must be in the notice and on the agenda",
    items: [
      "A description of the matters to be voted on, including the proposed wording of any resolution requiring a 3/4 vote, 80% vote or unanimous vote (s. 45(3)).",
      "The date, time and, if applicable, place — plus instructions for attending by telephone or other electronic means, if that will be permitted.",
      "For an AGM, the proposed budget and the financial statement referred to in section 103. If either is missing, ask about it before the meeting, not during the budget vote.",
      "Council determines the agenda, but persons holding at least 20% of the votes may, by written demand, propose a resolution or raise a matter. It must then be included in the notice of the next annual or special general meeting and on that meeting's agenda, apart from a meeting the demanding owners hold themselves under section 43(6) (s. 46).",
    ],
  },
  {
    h: "The budget vote sets your strata fees",
    items: [
      "The strata must prepare a budget for the coming fiscal year for approval by majority vote at each AGM, distributed with the notice and accompanied by a financial statement (s. 103). The proposed budget can be amended by majority vote at the meeting before the budget itself is voted on.",
      "The province says the budget must show, among other things, opening operating and contingency reserve fund balances, estimated income and expenditures, each lot's monthly contributions, and estimated year-end balances. Since November 1, 2023, the annual contingency reserve fund contribution must be at least 10% of the total amount budgeted for the operating fund.",
      "Within two weeks after the meeting at which a budget is passed, the strata must inform owners of any changes to their strata fees (s. 106). A deficit in the operating fund must be eliminated during the next fiscal year (s. 105(2)), so a flat fee proposal beside a deficit deserves a question from either side of the table.",
      "If the budget is not approved, a new budget must be prepared and put to a special general meeting within 30 days, or a longer period approved by a 3/4 vote at the AGM (s. 104(1)). Until a new budget passes, the old monthly fees and tight spending limits continue.",
    ],
  },
  {
    h: "Depreciation report and insurance: the two reports to actually read",
    items: [
      "Subject to the regulations, a strata must obtain a depreciation report from a qualified person estimating repair and replacement costs and expected life for major items (s. 94). Since July 1, 2024, strata corporations with five or more lots are on a five-year cycle and can no longer defer the report by an annual 3/4 vote, with transitional time to comply. Check the report's date before debating the reserve contribution.",
      "Contingency reserve spending is easier when it follows that report: an expenditure related to repair, maintenance or replacement recommended in the most current depreciation report can be approved by majority vote, while other contingency reserve expenditures generally need a 3/4 vote, apart from section 98 (s. 96).",
      "On insurance, the strata must review the adequacy of its coverage every year, report on the coverage at each AGM, and inform owners and tenants as soon as feasible of any material change, including a deductible increase (s. 154). Owners can use that report to check their own policy; councils should expect questions about deductibles, not just premiums.",
    ],
  },
  {
    h: "Resolutions, 3/4 votes, quorum and proxies",
    items: [
      "Matters are decided by majority vote unless the Act or regulations require or permit a different threshold (s. 50). A 3/4 vote means at least 3/4 of the votes cast by eligible voters present in person or by proxy, excluding abstentions (s. 1) — not 3/4 of everyone who owns a lot.",
      "Examples where a 3/4 vote can appear on an AGM agenda include a special levy calculated under sections 99, 100 or 195 (s. 108), contingency reserve spending outside the majority-vote categories in section 96, changing the fiscal year after the first AGM (s. 102), and dealing with an operating surplus in a way other than the options in section 105. The proposed wording belongs in the notice, and a 3/4 resolution can only be amended at the meeting if the change does not substantially change it and is itself approved by a 3/4 vote first (s. 50(2)).",
      "Business must not be conducted without quorum. Subject to the bylaws, quorum is eligible voters holding 1/3 of the votes, in person or by proxy — or 2/3 if there are fewer than four strata lots or fewer than four owners (s. 48). Unless the bylaws say otherwise, if quorum is not present within half an hour, the meeting adjourns to the same day the next week at the same time and place; if quorum is still not present within half an hour then, the eligible voters present in person or by proxy are the quorum.",
      "A proxy appointment must be in writing and signed, may be general or for a specific meeting or resolution, and may be revoked at any time (s. 56). Unless the document limits them, a proxy stands in your place and can vote, propose and second motions, and join the discussion. If you only want one vote cast one way, say so in the document.",
      "Each strata lot has one vote unless a Schedule of Voting Rights sets different rights (s. 53), and a bylaw may stop a lot's vote being exercised, except on 80% or unanimous matters, where the strata is entitled to register a lien against that lot. Check the registered bylaws before assuming who can vote.",
    ],
  },
  {
    h: "Electing council",
    items: [
      "At each AGM, the eligible voters present in person or by proxy must elect a council (s. 25). The number of people on council is set by the bylaws (s. 29).",
      "Generally, council members may be owners, individuals representing corporate owners, or tenants assigned a landlord's right to stand for council; a bylaw passed after the first AGM may allow other classes of people, and a bylaw may also bar someone from standing or continuing for a lot against which the strata is entitled to register a lien (s. 28).",
      "Council work is volunteer work with a legal standard: each member must act honestly and in good faith with a view to the strata's best interests, and with the care, diligence and skill of a reasonably prudent person in comparable circumstances (s. 31). Owners choosing candidates, and candidates putting a hand up, should both have that sentence in mind.",
    ],
  },
  {
    h: "If the AGM is late, or never happens",
    items: [
      "Start with the paper trail. Write to council naming the fiscal year end, the section 40 deadline, and the date you are asking for. An owner or tenant may also request a council hearing in writing, stating the reason; council must hold a meeting to hear the applicant within four weeks, and give a written decision within one week after the hearing if a decision was sought (s. 34.1).",
      "Money does not simply stop. If the fiscal year ends before a new budget is approved, owners continue paying the same monthly strata fees as under the previous budget, and operating spending is limited to the previous budget's types of expenses and category maximums, apart from section 98 (s. 104). That keeps the lights on, but it is no substitute for an approved budget.",
      "Owners have a lever of their own. Persons holding at least 20% of the votes may, by signed written demand, require a special general meeting to consider a specified resolution or matter; the strata must generally hold it within four weeks, and if it does not, the people who made the demand may hold the meeting themselves by following the Act, regulations and bylaws (s. 43).",
      "Councils running late should say so early, give a firm new date, and still give proper notice with the budget and financial statement. A short, honest delay explained in writing usually costs less trust than silence — and far less than a dispute.",
    ],
  },
];

const CHECKLIST = [
  "Confirm the fiscal year end, the meeting date, and whether notice was given at least two weeks ahead counting the four-day deemed-delivery rule.",
  "Check the package has the proposed budget, financial statement, matters to be voted on, and the proposed wording of every 3/4, 80% or unanimous resolution.",
  "Compare the new budget with last year's actuals: insurance, utilities, management, any deficit, and whether the contingency reserve contribution meets the 10% minimum.",
  "Look at the depreciation report's date and the next big items, then ask how the reserve contribution or any proposed levy lines up with them.",
  "Note the insurance report and deductibles, and check your own condo policy against them after the meeting.",
  "Decide how you will vote, or sign a written proxy that says whether it is general or limited to specific resolutions.",
  "Read the bylaws on quorum, council size and voting eligibility — the Act's defaults are not the whole story.",
  "Bring questions in writing, keep them to the agenda, and ask for the minutes afterwards. Minutes, including vote results, are records the strata must prepare (s. 35).",
];

export default function StrataAgmGuideBcPage() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <FaqSchema faqs={FAQS} />
        <h1 className="font-display text-4xl font-bold tracking-tight text-teal">
          Your BC strata AGM, from notice package to council election
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Our{" "}
          <Link
            href="/meetings"
            className="font-semibold text-teal underline underline-offset-2"
          >
            meeting guide
          </Link>{" "}
          compares the BC and Ontario numbers side by side. This page is the
          BC-only walkthrough for AGM season: what has to arrive in the
          package, what the budget and reports should tell you, how the votes
          are counted, and what owners and councils can each do when the
          meeting runs late.
        </p>

        {SECTIONS.map((s) => (
          <div
            key={s.h}
            className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-bold tracking-tight text-teal">
              {s.h}
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
              {s.items.map((i) => (
                <li key={i.slice(0, 48)}>{i}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            Owner prep checklist
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            {CHECKLIST.map((i) => (
              <li key={i.slice(0, 48)}>{i}</li>
            ))}
          </ol>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            Working through a levy on the agenda? Use the{" "}
            <Link
              href="/levy-calculator"
              className="font-semibold text-teal underline underline-offset-2"
            >
              levy calculator
            </Link>{" "}
            and the{" "}
            <Link
              href="/strata-special-levy-bc"
              className="font-semibold text-teal underline underline-offset-2"
            >
              BC special levy guide
            </Link>
            . Need records before the meeting, or a letter to council? The{" "}
            <Link
              href="/letter"
              className="font-semibold text-teal underline underline-offset-2"
            >
              free letter generator
            </Link>{" "}
            covers records requests, and the{" "}
            <Link
              href="/document-pack"
              className="font-semibold text-teal underline underline-offset-2"
            >
              $15 document pack
            </Link>{" "}
            adds the meeting requisition and levy challenge letters with
            deadline checklists.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold tracking-tight text-teal">
            Questions people ask
          </h2>
          <div className="mt-5 space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-line bg-bg px-5 py-4"
              >
                <summary className="cursor-pointer list-none text-[15px] font-bold text-teal marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {f.q}
                    <span
                      aria-hidden
                      className="mt-0.5 shrink-0 text-muted transition-transform group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Official sources:{" "}
            <a
              className="font-semibold text-teal underline underline-offset-2"
              href="https://www.bclaws.gov.bc.ca/civix/document/id/lc/statreg/98043_04"
              target="_blank"
              rel="noreferrer"
            >
              BC Strata Property Act, Part 4
            </a>
            ,{" "}
            <a
              className="font-semibold text-teal underline underline-offset-2"
              href="https://www.bclaws.gov.bc.ca/civix/document/id/lc/statreg/98043_06"
              target="_blank"
              rel="noreferrer"
            >
              Part 6 (finances)
            </a>
            ,{" "}
            <a
              className="font-semibold text-teal underline underline-offset-2"
              href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/98043_09"
              target="_blank"
              rel="noreferrer"
            >
              Part 9 (insurance)
            </a>
            , and the province&apos;s pages on{" "}
            <a
              className="font-semibold text-teal underline underline-offset-2"
              href="http://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/budgeting-and-strata-fees"
              target="_blank"
              rel="noreferrer"
            >
              budgeting and strata fees
            </a>{" "}
            and{" "}
            <a
              className="font-semibold text-teal underline underline-offset-2"
              href="http://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/legislation-and-changes/changes-to-legislation"
              target="_blank"
              rel="noreferrer"
            >
              changes to strata legislation
            </a>
            .
          </p>
          <p className="mt-4 text-sm text-muted">
            General information, not legal advice. Check your own bylaws —
            they can change some defaults above. Confirm your situation with
            the{" "}
            <a
              className="font-semibold text-teal underline underline-offset-2"
              href={PROVINCES.BC.tribunalUrl}
              target="_blank"
              rel="noreferrer"
            >
              BC Civil Resolution Tribunal
            </a>{" "}
            before acting.
          </p>
        </div>
      </div>
      <RelatedLinks
        links={[
          {
            href: "/meetings",
            label: "Meeting guide — BC and Ontario numbers side by side",
          },
          {
            href: "/bc-strata-depreciation-report",
            label: "BC strata depreciation reports",
          },
          {
            href: "/strata-insurance-deductible",
            label: "Who pays the strata insurance deductible?",
          },
          { href: "/reserve-fund", label: "Reserve fund explainer" },
          { href: "/checker", label: "Strata rules checker" },
        ]}
      />
    </>
  );
}
