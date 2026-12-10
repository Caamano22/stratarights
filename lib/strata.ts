/**
 * Province data for stratarights.ca.
 *
 * This is the single source of truth for strata/condo facts on the site.
 * Adding a province later is a data change only: add one entry to
 * PROVINCES below (with its ten situations) and remove it from
 * COMING_SOON. No component or page needs to change.
 *
 * Facts were verified Dec 4, 2026 against official sources — BC: the
 * Strata Property Act (BCLaws), gov.bc.ca strata pages, the Civil
 * Resolution Tribunal, VISOA and CHOA; Ontario: the Condominium Act,
 * 1998, O. Reg. 48/01, the Condominium Authority of Ontario and the
 * Condominium Authority Tribunal. The brief's 8 TO VERIFY items were
 * resolved the same day (see README): Ontario pet rules (s. 58), BC
 * insurance deductible chargeback (SPA s. 158), Ontario records
 * (s. 55 / O. Reg. 48/01 s. 13.3), Ontario EV charging (O. Reg. 48/01
 * ss. 24.1–24.7), Ontario lease notification (s. 83), Ontario
 * short-term rentals (CAT vs mediation/arbitration, s. 132), and the
 * CAT compensation limit rising to $50,000 on July 1, 2027 (O. Reg.
 * 237/26). Anything not verified is left out rather than guessed. All
 * content is general information, not legal advice — the pages say so
 * next to every answer.
 */

export type ProvinceId = "BC" | "ON";
export type Role = "owner" | "council";
export type SituationId =
  | "fines"
  | "pets"
  | "noise"
  | "parking"
  | "rentals"
  | "renovations"
  | "ev"
  | "shortterm"
  | "insurance"
  | "records";

export interface SituationContent {
  /** Short plain-language summary used on cards and the homepage guide. */
  short: string;
  /** The rule, in plain language. */
  intro: string[];
  /** Headed lists of detail (heading + bullet items). */
  sections: { heading: string; items: string[] }[];
  /** The deadline that matters, shown highlighted. */
  deadline: string;
  /** Action steps for the owner. */
  ownerActions: string[];
  /** Action steps for the council / board — the same rules, from the other side. */
  councilActions: string[];
}

export interface Province {
  id: ProvinceId;
  name: string;
  /** The governing Act. */
  act: string;
  /** One-line fine rule for the comparison table. */
  fineRule: string;
  /** One-line special-levy rule for the comparison table. */
  levyRule: string;
  /** One-line buyer-certificate rule for the comparison table. */
  certificateRule: string;
  /** One-line reserve-fund rule for the comparison table. */
  reserveRule: string;
  /** One-line records rule for the comparison table. */
  recordsRule: string;
  /** One-line meeting rule for the comparison table. */
  meetingRule: string;
  /** The tribunal to confirm with. */
  tribunal: string;
  tribunalShort: string;
  tribunalUrl: string;
  situations: Record<SituationId, SituationContent>;
}

export const SITUATIONS: {
  id: SituationId;
  title: string;
  short: string;
}[] = [
  {
    id: "fines",
    title: "I got a fine",
    short: "Can they fine me that much? What must they do first — and how do I fight it?",
  },
  {
    id: "pets",
    title: "Pets",
    short: "Can the building ban my dog? What about a pet I already had?",
  },
  {
    id: "noise",
    title: "Noise from a neighbour",
    short: "The upstairs unit is loud every night. What can I do, and who has to act?",
  },
  {
    id: "parking",
    title: "Parking trouble",
    short: "Someone is in my spot, or I got a ticket for parking in the wrong place.",
  },
  {
    id: "rentals",
    title: "Renting out my unit",
    short: "Can the strata stop me renting? What about Airbnb?",
  },
  {
    id: "renovations",
    title: "Renovations",
    short: "I want to renovate my unit. Do I need permission — and from whom?",
  },
  {
    id: "ev",
    title: "EV charger",
    short: "I want a charger at my parking stall. Can the council say no?",
  },
  {
    id: "shortterm",
    title: "Short-term rentals",
    short: "Can the building ban Airbnb? What happens if I list my unit?",
  },
  {
    id: "insurance",
    title: "Insurance chargeback",
    short: "A leak from my unit caused damage. Can they charge me the deductible?",
  },
  {
    id: "records",
    title: "Seeing the records",
    short: "I asked for the minutes and the budget. How fast must they hand them over?",
  },
];

export const PROVINCES: Record<ProvinceId, Province> = {
  BC: {
    id: "BC",
    name: "British Columbia",
    act: "Strata Property Act",
    fineRule:
      "Up to $200 per bylaw breach ($50 per rule); $1,000/day for short-term rentals",
    levyRule:
      "Special levy needs a 3/4 vote at a general meeting; your share follows unit entitlement",
    certificateRule:
      "Form B Information Certificate — within 1 week, max $35 + copying",
    reserveRule:
      "Depreciation report every 5 years (5+ lots); CRF min. 10% of operating budget",
    recordsRule:
      "Within 2 weeks (1 week for bylaws/rules); inspection free, copies max $0.25/page",
    meetingRule:
      "AGM within 2 months after fiscal year-end; quorum 1/3 of votes",
    tribunal: "Civil Resolution Tribunal",
    tribunalShort: "CRT",
    tribunalUrl: "https://civilresolutionbc.ca/",
    situations: {
      fines: {
        short: SITUATIONS[0].short,
        intro: [
          "Yes, a BC strata can fine you — but only within strict limits, and only if it follows the procedure in section 135 of the Strata Property Act. A fine imposed without that procedure can be overturned.",
        ],
        sections: [
          {
            heading: "The limits (Strata Property Regulation, s. 7.1)",
            items: [
              "At most $200 per contravention of a bylaw, $50 per contravention of a rule.",
              "At most $1,000 per day for a short-term rental bylaw breach.",
              "For a continuing breach, a further fine at most every 7 days (daily for short-term rentals).",
              "Your strata's own bylaws may set lower amounts — check them; the Act sets the ceiling, not the amount.",
            ],
          },
          {
            heading: "What the strata must do first (s. 135)",
            items: [
              "Receive a complaint about the contravention.",
              "Give you the particulars in writing — what you supposedly did, and when.",
              "Give you a reasonable opportunity to answer, including a hearing if you ask for one.",
              "Give you written notice of its decision to fine you.",
              "If any of those steps was skipped, the fine may be invalid — the Civil Resolution Tribunal has struck fines down for exactly that.",
            ],
          },
        ],
        deadline:
          "Ask for the hearing in writing as soon as the fine lands — don't wait for the next council meeting.",
        ownerActions: [
          "Ask in writing for the complaint particulars and a hearing (you can request a hearing at a council meeting under s. 34.1).",
          "Keep every letter and the date you received it. Do not just pay it to make it go away — paying can be treated as accepting it.",
          "If the strata won't back down, dispute it at the Civil Resolution Tribunal — it hears most strata disputes in BC.",
        ],
        councilActions: [
          "Follow s. 135 to the letter: complaint, written particulars, a chance to answer (hearing if asked), written decision. Skipping a step is the most common reason fines get overturned at the CRT.",
          "A fine can't be put on a lien — the strata collects it through the CRT, the courts, or by withholding a Form F when the unit sells.",
        ],
      },
      pets: {
        short: SITUATIONS[1].short,
        intro: [
          "A BC strata can restrict or ban pets through its bylaws — but there are three hard limits on that power.",
        ],
        sections: [
          {
            heading: "The limits",
            items: [
              "Your existing pet is grandfathered. A bylaw that prohibits a pet does not apply to a pet that was already living with you before the bylaw passed, as long as it keeps living with you (SPA s. 123(2)).",
              "Guide and service dogs are exempt. No pet bylaw applies to a certified guide dog or service dog, or a retired guide/service dog with its handler (s. 123(3)).",
              "The bylaw must actually be in force. A bylaw amendment has no effect until it is filed at the Land Title Office (s. 128) — and changing the pet bylaw needs a 3/4 vote of owners.",
            ],
          },
        ],
        deadline:
          "Check the registered bylaws and the filing date — an unfiled bylaw change has no effect.",
        ownerActions: [
          "Read the registered bylaws (not just the rules sheet on the noticeboard). Ask for the Land Title Office filing if the bylaw is new.",
          "If your pet predates the bylaw, say so in writing and keep vet records or photos showing when the pet arrived.",
          "If the strata fines you over a pet, the s. 135 procedure still applies — complaint, particulars, a chance to answer, written decision.",
        ],
        councilActions: [
          "Enforce the bylaw as registered, not as you wish it read. A pet ban adopted by council alone, without a 3/4 owner vote and Land Title Office filing, is unenforceable.",
        ],
      },
      noise: {
        short: SITUATIONS[2].short,
        intro: [
          "Unreasonable noise is a bylaw breach in most BC stratas, and the strata council is responsible for enforcing the bylaws — not you, alone, against your neighbour.",
        ],
        sections: [
          {
            heading: "How it works",
            items: [
              "Most bylaws (including the Standard Bylaws) ban noise that unreasonably disturbs another owner or tenant. “Unreasonable” is the test — ordinary living noise usually isn't enough.",
              "Complain to the council in writing, with dates and times. The council must then follow the s. 135 process against the noisy unit: complaint, particulars, a chance to answer, written decision — and can fine up to $200 per contravention.",
              "If the council won't act, you can ask for a hearing at a council meeting (s. 34.1) or take the dispute to the Civil Resolution Tribunal — owners can dispute a strata's failure to enforce its bylaws there.",
            ],
          },
        ],
        deadline:
          "Put it in writing with dates and times — a verbal complaint leaves no trail.",
        ownerActions: [
          "Keep a dated noise log for a week or two — times, duration, what it sounded like. Recordings help if the noise is loud enough to capture.",
          "Put the complaint in writing to the council or manager, and keep a copy.",
        ],
        councilActions: [
          "A written complaint triggers the s. 135 process. Ignoring a genuine noise complaint can itself be taken to the CRT by the owner who complained.",
        ],
      },
      parking: {
        short: SITUATIONS[3].short,
        intro: [
          "Parking stalls in a BC strata are usually common property, or limited common property assigned to your lot — they are almost never part of what you own outright. That matters, because the strata's bylaws and rules govern how they are used.",
        ],
        sections: [
          {
            heading: "What to check",
            items: [
              "Your strata plan and bylaws. They say whether your stall is limited common property for your lot only, or common property the strata can reassign.",
              "The bylaws and rules on parking. They can set who parks where, visitor parking, and fines for breaches — up to $200 per bylaw contravention, following the s. 135 procedure.",
              "If someone is in your stall, tell the council or manager in writing. The strata enforces parking — you generally can't tow or ticket another owner's car yourself.",
            ],
          },
        ],
        deadline:
          "Photograph it, report it in writing — the strata enforces parking, not you.",
        ownerActions: [
          "Photograph the car in your stall, with the date. Send the photo and a written complaint to the council or manager.",
          "If the strata fines you for a parking breach, the s. 135 procedure applies — particulars, a chance to answer, written decision — and you can dispute it at the CRT.",
        ],
        councilActions: [
          "Enforce parking consistently and through the s. 135 process. A fine for a parking breach without particulars and a chance to answer will not survive a CRT challenge.",
        ],
      },
      rentals: {
        short: SITUATIONS[4].short,
        intro: [
          "No BC strata can stop you renting out your unit. Since November 24, 2022, residential rental-restriction bylaws are invalid — every one of them, without any vote needed to remove them.",
        ],
        sections: [
          {
            heading: "What changed (Bill 44, Nov 24, 2022)",
            items: [
              "A bylaw is unenforceable if it restricts an owner's right to freely lease their strata lot (SPA s. 121). The old exemption that allowed rental-restriction bylaws was repealed.",
              "Any rental-restriction bylaw still sitting in your building's registered bylaws has no effect. No strata bylaw change is needed — the legislation did it.",
              "You still have to follow the other bylaws and rules: give the strata a Form K — Notice of Tenant's Responsibilities, and your tenant must comply with the bylaws and rules.",
            ],
          },
          {
            heading: "What the strata can still restrict",
            items: [
              "Short-term rentals (Airbnb and similar) — bylaws banning or limiting them are still allowed, with fines up to $1,000 per day.",
              "Age — only a bylaw requiring one or more residents to be 55 or older (s. 123.1), with exemptions for caregivers, existing residents, children and younger spouses.",
            ],
          },
        ],
        deadline:
          "Rental-restriction bylaws have been invalid since Nov 24, 2022 — but short-term rental bylaws still stand.",
        ownerActions: [
          "Give the strata a Form K when you rent the unit out, and make sure your tenant has the bylaws and rules.",
          "If the strata tries to enforce a rental-restriction bylaw, point to s. 121 in writing — and dispute any fine at the CRT.",
        ],
        councilActions: [
          "Stop enforcing any rental-restriction bylaw — it is invalid, and fines based on it will fail at the CRT. Do enforce Form K requirements and the other bylaws against landlords and tenants alike.",
        ],
      },
      renovations: {
        short: SITUATIONS[5].short,
        intro: [
          "Renovating inside your own unit usually needs the strata's approval under the bylaws — and anything that touches common property needs an owner vote.",
        ],
        sections: [
          {
            heading: "The two levels",
            items: [
              "Inside your lot: check the bylaws. Most require council approval for alterations — flooring, plumbing, electrical, removing walls. The bylaws set the process; follow it in writing, and get the approval in writing before you start.",
              "Common property: a significant change in the use or appearance of common property needs a 3/4 vote of owners (SPA s. 71) — except for EV charging, where a majority vote is now enough.",
              "Without approval, the strata can require you to restore the unit, and can fine you for the bylaw breach (up to $200, s. 135 procedure).",
            ],
          },
        ],
        deadline:
          "Get the approval in writing before work starts — not after.",
        ownerActions: [
          "Read the alteration bylaw before you hire anyone. Apply in writing with plans, and don't start work until the approval is in writing.",
          "Keep the approval, the contractor's insurance, and photos of the before-and-after.",
        ],
        councilActions: [
          "Put alteration approvals in writing with conditions (hours, insurance, inspection). An unapproved alteration is a bylaw breach — use the s. 135 process, don't just send a bill.",
        ],
      },
      ev: {
        short: SITUATIONS[6].short,
        intro: [
          "BC changed the rules in December 2023 to make EV charging easier — and a strata can no longer just say no.",
        ],
        sections: [
          {
            heading: "The owner request process (SPA ss. 90.1–90.3)",
            items: [
              "Once the process applies to your strata, the strata must not unreasonably refuse a properly made request to install EV charging at your parking stall.",
              "The strata must decide within 3 months of receiving your request, and can require you to agree in writing to reasonable conditions.",
              "You pay for your own installation, unless you and the strata agree otherwise (s. 90.3).",
              "Votes got easier too: a majority vote (not 3/4) now approves reserve-fund spending on EV charging (s. 96) and significant changes to common property for EV charging (s. 71).",
            ],
          },
          {
            heading: "When the process applies",
            items: [
              "For stratas with 5+ lots, once the building has its electrical planning report — or the deadline to get one has passed (Dec 31, 2026 in Metro Vancouver, the Fraser Valley and the Capital Region; Dec 31, 2028 elsewhere).",
              "For stratas with fewer than 5 lots, the process applies from Dec 31, 2026.",
            ],
          },
        ],
        deadline:
          "The strata has 3 months to decide, and can't refuse without a good reason — electrical capacity is the usual one.",
        ownerActions: [
          "Make the request in writing, with the details of what you want to install and where.",
          "If the strata refuses, ask for the reason in writing — a refusal needs a documented technical reason, and you can dispute it at the CRT.",
        ],
        councilActions: [
          "Get the electrical planning report done before the deadline — without it, a refusal is much harder to defend at the CRT. Refusals need a documented technical reason (e.g. capacity that can't practicably be managed), not a preference against chargers.",
        ],
      },
      shortterm: {
        short: SITUATIONS[7].short,
        intro: [
          "A BC strata can ban or limit short-term rentals — and the fines for breaking that bylaw are the steepest in the Act.",
        ],
        sections: [
          {
            heading: "The rules",
            items: [
              "A bylaw prohibiting or limiting the use of a residential strata lot as paid vacation, travel or temporary accommodation is allowed (the Nov 2022 rental changes did not touch short-term rentals).",
              "The fine can be up to $1,000 per day for a short-term rental bylaw breach — and for a continuing breach, a further fine every day, not every 7 days.",
              "Adopting or amending the bylaw needs a 3/4 vote of owners, and the amendment has no effect until filed at the Land Title Office (s. 128).",
              "The s. 135 procedure still applies: complaint, written particulars, a chance to answer, written decision.",
            ],
          },
        ],
        deadline:
          "Up to $1,000 a day — the steepest fine in the Act. Check the bylaw was properly adopted and filed.",
        ownerActions: [
          "Read the short-term rental bylaw as registered — some buildings ban it outright, others allow it with conditions (minimum stays, registration, guest limits).",
          "If you are fined, check the s. 135 steps were followed and that the bylaw was properly adopted and filed.",
        ],
        councilActions: [
          "Before fining, confirm the bylaw was adopted by a 3/4 vote and filed. Short-term rental fines are the most-litigated strata fines in BC — procedure matters.",
        ],
      },
      insurance: {
        short: SITUATIONS[8].short,
        intro: [
          "If a leak or other damage from your unit caused a claim on the strata's insurance, the deductible becomes the question — and the default answer surprises most owners: paying the deductible is a common expense, shared by everyone (Strata Property Act, s. 158(1)). The strata can recover it from an owner only where that owner is responsible for the loss (s. 158(2)).",
        ],
        sections: [
          {
            heading: "The default — everyone pays",
            items: [
              "The deductible on a claim against the strata's insurance is a common expense, contributed through strata fees by unit entitlement. Unless the strata recovers it from someone, the building pays.",
            ],
          },
          {
            heading: "The exception — a responsible owner (s. 158(2))",
            items: [
              "The Act lets the strata sue an owner to recover the deductible where that owner is responsible for the loss or damage. It is the owner's liability in full — not divided by unit entitlement.",
              "Responsibility does not require fault. The BC government notes an owner can be deemed responsible even if not at fault or negligent — for example, where a dishwasher hose in the unit breaks and damages common property or other lots. The facts and any valid deductible bylaw still matter, so the paper trail counts for both sides.",
              "A deductible chargeback on its own can't be put on a lien — it is not on the list in s. 116. The strata has to establish the owner's responsibility, usually through the Civil Resolution Tribunal or the courts, or rely on a valid chargeback bylaw or a s. 133 process.",
              "No owner vote is needed to pay a deductible: s. 158(3) says no owner approval is required for a special levy or a contingency reserve fund expenditure to cover a deductible the strata must pay.",
            ],
          },
          {
            heading: "A chargeback is not a fine",
            items: [
              "It is a cost the strata actually paid, passed to the unit that caused it. The strata's own insurance covers the building and common property; your contents, improvements and liability are yours to insure — get your own policy.",
            ],
          },
        ],
        deadline:
          "Ask for the insurer's letter and the deductible figure — and check your own liability coverage.",
        ownerActions: [
          "Ask for the insurer's letter: what happened, what it cost, and what the deductible is. Check your own insurance — your liability coverage may pay it.",
          "If you disagree that your unit caused the loss, dispute it in writing and keep the plumber's or adjuster's report.",
          "You can request a hearing at a council meeting (s. 34.1) and take the dispute to the CRT.",
        ],
        councilActions: [
          "Charge back only the deductible, with the insurer's documentation behind it, and only where the loss traces to that unit. A chargeback without the paper trail is a CRT dispute waiting to happen.",
          "Remember the default is a common expense — the strata pays it through fees unless responsibility is established.",
        ],
      },
      records: {
        short: SITUATIONS[9].short,
        intro: [
          "As a BC strata owner, you have a right to see the strata's records — and the strata has a deadline to hand them over.",
        ],
        sections: [
          {
            heading: "The rules (SPA ss. 35–36)",
            items: [
              "The strata must keep a defined set of records (s. 35): minutes with vote results, council and owner lists, books of account, the strata plan, bylaws and rules, contracts, correspondence, budgets, financial statements, bank records, Form Bs, and every depreciation, electrical planning and major repair report.",
              "On your written request, the strata must make them available for inspection or provide copies — within 2 weeks, or within 1 week if you asked for the bylaws or rules.",
              "Inspection is free. Copies cost at most $0.25 per page.",
              "Need a snapshot for a sale? A Form B Information Certificate must be given within 1 week and costs at most $35 plus copying. It states the fees, what the lot owes, approved levies, the reserve balance, unfiled bylaw changes, court/tribunal cases and the insurance summary — and the strata is bound by what it states.",
            ],
          },
        ],
        deadline:
          "Deadline: 2 weeks for records (1 week for bylaws and rules). Inspection is free; copies max $0.25 a page.",
        ownerActions: [
          "Put the request in writing, list the records and the period, and date it. Ask to inspect, get copies, or both.",
          "If the strata refuses or misses the deadline, the Civil Resolution Tribunal can order the records produced.",
        ],
        councilActions: [
          "Missing the 2-week deadline is one of the easiest CRT losses a strata can take. Keep the s. 35 records in order — a strata with no records cannot meet the rule, and cannot fill in a Form B.",
        ],
      },
    },
  },
  ON: {
    id: "ON",
    name: "Ontario",
    act: "Condominium Act, 1998",
    fineRule:
      "No general power to fine — enforcement is by compliance orders and chargebacks of real costs",
    levyRule:
      "No BC-style levy vote — a large one-time charge is usually a special assessment added to common expenses",
    certificateRule:
      "Status certificate — within 10 days, max $100 incl. tax",
    reserveRule:
      "Reserve fund study — Class 1 within 1 year, updates every 3 years; Form 15 within 15 days",
    recordsRule:
      "Board answers within 30 days on the CAO form; core records free electronically",
    meetingRule:
      "AGM within 6 months after fiscal year-end; quorum 25% of units (15% third attempt)",
    tribunal: "Condominium Authority Tribunal",
    tribunalShort: "CAT",
    tribunalUrl: "https://tribunalsontario.ca/cat/",
    situations: {
      fines: {
        short: SITUATIONS[0].short,
        intro: [
          "Ontario is different from BC in an important way: Ontario condo corporations have no general power to fine owners. The Condominium Act, 1998 doesn't give them a fining power. What they can do instead is charge back real costs and seek a compliance order.",
        ],
        sections: [
          {
            heading: "What the corporation can do",
            items: [
              "Charge back actual costs — repairs, or the legal costs of enforcement where the declaration allows it. A chargeback must trace to a real cost; a round-number “fine” with nothing behind it has no footing.",
              "Seek a compliance order (s. 134) — a court order, or a Condominium Authority Tribunal order for matters in the CAT's jurisdiction, requiring the owner or occupant to stop breaking the declaration, by-laws or rules.",
              "Lien the unit for unpaid common expenses, including chargebacks added to them (s. 85) — so an unpaid chargeback can still become a lien.",
            ],
          },
        ],
        deadline:
          "Check the amount: a chargeback needs a real cost behind it. A flat “fine” with no invoice is the thing to challenge.",
        ownerActions: [
          "Ask what the amount actually is: a cost, with an invoice behind it — or a penalty dressed up as one? Ask for the breakdown in writing.",
          "If the dispute is about pets, parking, vehicles, storage or a nuisance, the Condominium Authority Tribunal can hear it (filing $25, mediation $50, adjudication $125).",
          "Other compliance disputes go through mediation and then arbitration (s. 132) before court.",
        ],
        councilActions: [
          "Don't call it a fine. Charge back only costs the corporation actually incurred, and keep the invoices — a chargeback without a real cost behind it won't survive a challenge, and legal-cost chargebacks have been found unreasonable where there was no order first (Amlani, 2020).",
        ],
      },
      pets: {
        short: SITUATIONS[1].short,
        intro: [
          "A pet restriction in Ontario can sit in the declaration or in a board rule — and where it sits decides how hard it is to challenge. The Condominium Authority Tribunal can hear pet disputes either way.",
        ],
        sections: [
          {
            heading: "The declaration first",
            items: [
              "A restriction written into the declaration carries the most weight. It is not subject to the reasonableness test that applies to rules, and changing it needs the written consent of the owners of at least 80% of the units (s. 107).",
            ],
          },
          {
            heading: "Then the by-laws, then the rules",
            items: [
              "A board rule can also ban or limit pets (s. 58(1)) — but it must be reasonable and consistent with the Act, the declaration and the by-laws (s. 58(2)).",
              "Owners of at least 15% of the units can requisition a meeting to amend or repeal a rule (ss. 46, 58(5)). A new rule takes effect 30 days after the board gives notice, unless owners requisition a meeting (ss. 58(6)–(7)).",
              "Nothing in s. 58 exempts a pet already living in the unit — whether an existing pet may stay comes down to the wording of the restriction itself. Read it closely.",
              "Service animals are not pets. Accommodation for a disability assistance animal is protected by the Human Rights Code, and those disputes go to the Human Rights Tribunal of Ontario, not the CAT.",
            ],
          },
        ],
        deadline:
          "The declaration is the top document — start there, not with the rule sheet.",
        ownerActions: [
          "Get the actual wording of the provision the corporation is relying on — declaration, by-law or rule — and check it says what they claim it says.",
          "Keep a record of any enforcement: dates, letters, who was told what.",
          "If the corporation won't act on a breach, or is enforcing a provision unfairly, a CAT application is the route (filing $25, mediation $50, adjudication $125).",
        ],
        councilActions: [
          "Enforce the documents as written, and consistently. Selective enforcement of a pet provision is one of the things the CAT hears.",
        ],
      },
      noise: {
        short: SITUATIONS[2].short,
        intro: [
          "Noise is one of the disputes the Condominium Authority Tribunal can hear directly — even if your building's documents don't mention noise at all.",
        ],
        sections: [
          {
            heading: "How it works",
            items: [
              "The CAT hears nuisances: noise, vibration, smoke, vapour, light and odour — whether or not a governing-document provision covers them.",
              "The CAT process has three stages: negotiation, mediation, then adjudication. Fees are $25 to file, $50 for mediation, $125 for adjudication.",
              "The CAT can order a party to comply, stop, or take action, and can award compensation (up to the greater of $25,000, rising to $50,000 from July 1, 2027).",
              "The CAT cannot deal with anything likely to cause injury, illness or damage to the corporation's property — those go elsewhere.",
            ],
          },
        ],
        deadline:
          "Log it for a week, tell the board in writing, then the CAT is the route if nothing changes.",
        ownerActions: [
          "Keep a dated log — times, duration, what it sounded like — and tell the board or manager in writing first. The CAT expects you to have tried the building's own process.",
          "If the board won't act, or the noise continues, file with the CAT. The corporation not addressing a nuisance is itself a complaint the CAT hears.",
        ],
        councilActions: [
          "Don't sit on a noise complaint — “the corporation is not adequately addressing a nuisance” is itself a CAT complaint. Act, document what you did, and keep the paper trail.",
        ],
      },
      parking: {
        short: SITUATIONS[3].short,
        intro: [
          "Parking and vehicle disputes are squarely in the Condominium Authority Tribunal's jurisdiction — as long as a provision in the governing documents deals with them.",
        ],
        sections: [
          {
            heading: "How it works",
            items: [
              "The CAT hears disputes about provisions in the declaration, by-laws or rules on pets, vehicles, parking and storage — including charges related to those issues.",
              "Common complaints the CAT sees: a resident not complying with the parking provisions, the corporation not enforcing them, rules that aren't reasonable, or inconsistent provisions in the documents.",
              "There must be a relevant provision in the governing documents to file this type of application — if the documents say nothing about parking, the CAT route may not fit.",
            ],
          },
        ],
        deadline:
          "Find the provision in the governing documents first — the CAT needs one to act.",
        ownerActions: [
          "Find the provision — declaration, by-law or rule — that covers your spot or the breach, and keep a dated record (photos, dates, messages to the board or manager).",
          "If the board won't enforce it, or is enforcing it unfairly, a CAT application is the route (filing $25, mediation $50, adjudication $125).",
        ],
        councilActions: [
          "Apply the parking provisions consistently and in writing. The CAT hears “the corporation is not enforcing the governing documents” as a complaint in its own right.",
        ],
      },
      rentals: {
        short: SITUATIONS[4].short,
        intro: [
          "In Ontario you can rent out your condo unit. The corporation can't stop you — but your tenant is bound by the building's rules, and you stay responsible for them.",
        ],
        sections: [
          {
            heading: "Your tenant is bound",
            items: [
              "Under s. 119 of the Condominium Act, 1998, the corporation, directors, owners and occupiers must all comply with the Act, the declaration, the by-laws and the rules.",
              "If your tenant breaks a rule, the corporation can pursue compliance against the tenant — but cost chargebacks usually land on the unit, and therefore on you as the owner.",
            ],
          },
          {
            heading: "Tell the corporation — within 10 days (s. 83)",
            items: [
              "Within 10 days of entering into a lease or a renewal: notify the corporation the unit is leased; give the tenant's name, your address, and a copy of the lease or renewal (or a summary on the CAO's prescribed form); and give the tenant a copy of the declaration, by-laws and rules.",
              "The same 10-day clock runs when a lease ends and is not renewed — notify the corporation in writing. The corporation keeps a record of the notices it receives.",
              "The corporation has no power to approve or reject a tenant. Section 83 is a notice-and-registration system, not an approval system.",
            ],
          },
        ],
        deadline:
          "10 days from signing (or renewing) the lease — tell the corporation, and give your tenant the documents.",
        ownerActions: [
          "Put your tenant's details in writing to the corporation within 10 days. Use the CAO's Summary of Lease or Renewal form if you don't want to share the full lease.",
          "Give your tenant the declaration, by-laws and rules before they take possession — you can't tell a tribunal your tenant was on notice of a rule if you never gave them the rules.",
          "Check the declaration for any leasing provisions before you sign a lease.",
        ],
        councilActions: [
          "Deal with the tenant directly on compliance — s. 119 binds occupiers, not just owners. But remember the owner is the one the chargeback usually lands on.",
          "Keep the s. 83 record of leased units — it is the corporation's file on who actually lives in the building.",
        ],
      },
      renovations: {
        short: SITUATIONS[5].short,
        intro: [
          "In Ontario, what you can change depends on what you're changing: your unit, or the common elements.",
        ],
        sections: [
          {
            heading: "The two levels",
            items: [
              "Your own unit: you generally don't need board approval for work inside your unit — unless it affects the common elements, the structure, or building systems (plumbing, electrical, HVAC), or the declaration says otherwise. Check the declaration first.",
              "Common elements: any alteration to the common elements needs board approval (s. 98), and usually a written agreement with the corporation setting out who pays, who maintains it, and what happens when you sell.",
              "If you don't do the work you're responsible for (for example, repairs after damage), the corporation can do it and charge the cost back to your unit (s. 92).",
            ],
          },
        ],
        deadline:
          "Common elements need board approval and a written agreement (s. 98).",
        ownerActions: [
          "Read the declaration's alteration and maintenance sections before you sign a contractor.",
          "If the work touches common elements, get the board's written approval and the s. 98 agreement — don't rely on a verbal okay.",
        ],
        councilActions: [
          "Use the s. 98 agreement for common-element alterations — it sets out cost, maintenance and what happens on sale. Verbal approvals create the disputes the CAT and courts see most.",
        ],
      },
      ev: {
        short: SITUATIONS[6].short,
        intro: [
          "Ontario has a separate, fixed process for EV chargers — the board can't just say no, and it can't make you go through the usual common-element approval either.",
        ],
        sections: [
          {
            heading: "The process (O. Reg. 48/01, ss. 24.1–24.7)",
            items: [
              "Those sections are deemed part of every corporation's declaration, and no board may approve amending or repealing them — a corporation cannot vote the process away.",
              "Your installation is exempt from the usual s. 98 approval for changes to the common elements (s. 24.4).",
            ],
          },
          {
            heading: "Your application (s. 24.5)",
            items: [
              "It must be in writing and signed by you, identify you and your address for service, and include drawings, specifications and the location of the proposed installation.",
              "The board must answer in writing within 60 days (or a period you both agree to in writing). If the board says nothing, the application is deemed not rejected.",
            ],
          },
          {
            heading: "The only three reasons to refuse",
            items: [
              "A refusal needs a professional report showing the installation would break a law (including the Electrical Safety Code), harm the structure, or pose a serious risk to health, safety or property.",
              "A ban in the declaration, by-laws or rules does not count as a reason — s. 24.5 excludes those.",
              "After acceptance, you and the corporation sign an installation agreement within 90 days. You generally pay the installation costs.",
              "If you disagree with the board, the route is mediation and arbitration — not the CAT.",
            ],
          },
        ],
        deadline:
          "60 days for the board to answer in writing — silence is not a refusal.",
        ownerActions: [
          "Send a written, signed application with drawings, specifications and the location. The CAO publishes template application and response forms.",
          "If the board says nothing within 60 days, the application is deemed not rejected.",
          "Don't start electrical work in a parkade without written approval — unapproved work on common elements is the expensive kind of mistake.",
        ],
        councilActions: [
          "Answer in writing within 60 days. A refusal needs a professional report, and a copy of it must go to the owner with the response.",
          "Write an EV policy before the first request arrives. Ad-hoc refusals are the ones that end up as disputes.",
        ],
      },
      shortterm: {
        short: SITUATIONS[7].short,
        intro: [
          "In Ontario, short-term rentals are governed by the building's own documents — and disputes about them usually don't go to the CAT.",
        ],
        sections: [
          {
            heading: "How it works",
            items: [
              "A corporation can restrict short-term rentals through its declaration or by-laws. The declaration is the strongest place for the restriction to sit.",
              "Disputes about compliance with the declaration, by-laws or rules go through mediation and then arbitration (s. 132) — the CAT's jurisdiction covers records, pets, vehicles, parking, storage and nuisances, and short-term rentals generally fall outside it. The CAT has dismissed short-term rental cases as outside its jurisdiction (Gruzdeva, 2023 ONCAT 184).",
              "The CAT can still hear related issues — noise, pets, parking or vehicles caused by a short-term rental — as nuisances or governing-document disputes.",
              "Remember the distinction: the corporation has no general power to fine. It enforces through compliance orders and chargebacks of real costs.",
              "Municipal short-term rental rules (for example Toronto's licensing rules) apply on top of the building's own rules — you need to satisfy both.",
            ],
          },
        ],
        deadline:
          "Declaration first, then mediation/arbitration — the CAT generally doesn't hear short-term rental disputes.",
        ownerActions: [
          "Read the declaration before you list the unit. If it bans short-term rentals, a listing is a breach from day one.",
          "If you are already listed and the board objects, get the board's position in writing and get advice before the next booking.",
        ],
        councilActions: [
          "If short-term rentals are a problem in your building, the restriction belongs in the declaration or a by-law — a rule alone may not carry it. And budget for mediation/arbitration, not the CAT.",
        ],
      },
      insurance: {
        short: SITUATIONS[8].short,
        intro: [
          "In Ontario, the deductible chargeback is written into the Act — but it only applies where the damage was your unit's fault.",
        ],
        sections: [
          {
            heading: "The rule (Condo Act, s. 105(2))",
            items: [
              "If an owner, their tenant, or someone living in the unit with the owner's permission or knowledge causes damage to the owner's own unit by an act or omission, the lesser of the repair cost and the corporation's deductible is added to that unit's common expenses.",
              "That means the chargeback is capped at the deductible — and it only applies where the damage was caused by someone connected to your unit.",
              "The corporation insures the common elements and the units (other than improvements); you insure your contents, improvements and liability.",
            ],
          },
        ],
        deadline:
          "The chargeback is capped at the lesser of the repair cost and the deductible — ask for the figures.",
        ownerActions: [
          "Ask for the insurer's letter and the deductible figure, and check whether the damage really traces to your unit.",
          "Check your own insurance — your liability coverage may pay the deductible. If the chargeback is tied to a repair or maintenance issue, note that the CAT does not hear repair disputes — that route is mediation/arbitration.",
        ],
        councilActions: [
          "Apply s. 105(2) exactly: the lesser of repair cost and deductible, added to the unit's common expenses. Document the cause — a chargeback without a cause is a dispute.",
        ],
      },
      records: {
        short: SITUATIONS[9].short,
        intro: [
          "As an Ontario condo owner, you have a right to examine the corporation's records — and if the corporation refuses, the Condominium Authority Tribunal can order them produced.",
        ],
        sections: [
          {
            heading: "How to ask (Condo Act, s. 55; O. Reg. 48/01, s. 13.3)",
            items: [
              "Use the CAO's prescribed “Request for Records” form. The board must answer within 30 days, on its prescribed response form, listing each record, whether it is a core record, and any fee.",
              "You don't have to say why you want the records — but the request must relate solely to your interests as an owner, purchaser or mortgagee.",
            ],
          },
          {
            heading: "What it costs",
            items: [
              "Core records — the declaration, by-laws and rules, current budget, latest financial statements and auditor's report, reserve fund plan, minutes from the last 12 months, and the record of owners and leased units — are free when delivered electronically.",
              "Paper copies cost at most $0.20 a page. Other records can carry a reasonable fee for the labour and delivery actually involved.",
              "You have 60 days to pay a fee or apply to the CAT, or the request is treated as abandoned. If the board never responds at all, you have 6 months to apply.",
            ],
          },
          {
            heading: "If they refuse",
            items: [
              "The CAT hears records disputes: a record refused, a fee you disagree with, records that are inadequate, or records not kept long enough.",
              "A refusal without reasonable excuse can cost the corporation a penalty of up to $5,000 (s. 1.44(3)). The CAT process is three stages — negotiation, mediation, adjudication — with fees of $25 to file, $50 for mediation, $125 for adjudication.",
            ],
          },
        ],
        deadline:
          "Board answers within 30 days. Core records delivered electronically are free.",
        ownerActions: [
          "Put the request on the CAO's form, list the records and the period, and date it. Ask for electronic delivery of core records.",
          "If the corporation doesn't respond, refuses, or charges a fee you think is wrong, file with the CAT — don't just keep asking.",
        ],
        councilActions: [
          "Records disputes are the CAT's most common case type. Answer within 30 days on the prescribed form — a refusal with no reason is the fastest way to a CAT order (and a penalty) against the corporation.",
        ],
      },
    },
  },
};

export const COMING_SOON_PROVINCES = [
  "Alberta",
  "Saskatchewan",
  "Manitoba",
  "Québec",
  "Nova Scotia",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Prince Edward Island",
  "Yukon",
  "Northwest Territories",
  "Nunavut",
] as const;

export function formatMoney(n: number): string {
  return n.toLocaleString("en-CA", {
    style: "currency",
    currency: "CAD",
  });
}

export interface LevyInput {
  province: ProvinceId;
  /** Total amount the building is raising. */
  total: number;
  /** Payable over this many months. */
  months: number;
  /** BC only: your unit entitlement. */
  unitEntitlement?: number;
  /** BC only: total unit entitlement of all lots. */
  totalUnitEntitlement?: number;
  /** Ontario only: your share of common expenses, in percent. */
  sharePct?: number;
}

export interface LevyResult {
  share: number;
  monthly: number;
  method: string;
}

/**
 * Work out one owner's share of a special levy. BC: share by unit
 * entitlement (SPA s. 108). Ontario: share of common expenses.
 */
export function calcLevy(input: LevyInput): LevyResult {
  if (input.province === "BC") {
    const ue = input.unitEntitlement ?? 0;
    const totalUe = input.totalUnitEntitlement ?? 0;
    const share = totalUe > 0 ? (input.total * ue) / totalUe : 0;
    return {
      share,
      monthly: share / Math.max(input.months, 1),
      method: `Your unit entitlement (${ue}) ÷ total unit entitlement (${totalUe}) × ${formatMoney(input.total)}.`,
    };
  }
  const pct = input.sharePct ?? 0;
  const share = (input.total * pct) / 100;
  return {
    share,
    monthly: share / Math.max(input.months, 1),
    method: `Your share of common expenses (${pct}%) × ${formatMoney(input.total)}.`,
  };
}

/** Letter generator types (free tool). The $15 document pack adds levy-challenge and meeting-requisition letters. */
export type LetterType = "fine" | "records-bc" | "records-on";

export interface LetterFields {
  name: string;
  corporation: string;
  unit: string;
  detail: string;
  date: Date;
}

export const LETTER_TYPES: { id: LetterType; title: string; short: string }[] = [
  {
    id: "fine",
    title: "Dispute a strata fine (BC)",
    short: "Ask for the s. 135 particulars and a hearing before the fine stands.",
  },
  {
    id: "records-bc",
    title: "Request strata records (BC)",
    short: "Ask for the s. 35 records in writing — 2 weeks, 1 week for bylaws and rules.",
  },
  {
    id: "records-on",
    title: "Request condo records (Ontario)",
    short: "Ask on the CAO's form — the board answers within 30 days.",
  },
];

function orBlank(v: string, fallback: string): string {
  return v.trim() ? v.trim() : fallback;
}

/**
 * Build the letter text. Draft wording only — the letter cites the
 * section, but the owner should check it against the current form and
 * their own documents before sending.
 */
export function buildLetter(type: LetterType, f: LetterFields): string {
  const dateStr = f.date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const name = orBlank(f.name, "[Your name]");
  const corp = orBlank(f.corporation, "[Strata / condo corporation]");
  const unit = orBlank(f.unit, "[Unit]");
  const detail = orBlank(f.detail, "[Details]");

  if (type === "fine") {
    return `${dateStr}

${corp}
Re: Dispute of fine — ${unit}

Dear Council,

I am writing to dispute the following fine:

${detail}

Under section 135 of the Strata Property Act, before imposing a fine the strata corporation must have received a complaint, given me the particulars of the complaint in writing, given me a reasonable opportunity to answer it (including a hearing if I request one), and given me written notice of its decision.

Please send me the particulars of the complaint in writing, and I request a hearing at a council meeting to answer it. Please do not treat the fine as payable until that process is complete.

Thank you,
${name}`;
  }

  if (type === "records-bc") {
    return `${dateStr}

${corp}
Re: Request for strata records — ${unit}

Dear Council,

Under section 36 of the Strata Property Act, I request the following records:

${detail}

I would like to inspect the records, and to receive copies of the items listed above. I understand inspection is free and copies cost at most $0.25 per page, and that the strata corporation must comply within 2 weeks (1 week for bylaws and rules).

Please confirm in writing when the records will be available.

Thank you,
${name}`;
  }

  return `${dateStr}

${corp}
Re: Request for condo records — ${unit}

Dear Board,

Under section 55 of the Condominium Act, 1998, I request the following records on the Condominium Authority of Ontario's Request for Records form:

${detail}

I would like to examine the records, and to receive copies of the items listed above, in electronic form where possible. I understand electronic copies of core records are provided free of charge, and that the board must respond within 30 days.

Please confirm in writing when the records will be available and what fee, if any, applies.

If the corporation cannot provide a record, please say so in writing and explain why — owners can ask the Condominium Authority Tribunal to resolve records disputes.

Thank you,
${name}`;
}

/**
 * Pack-only letter types ($15 document pack). These are deliberately NOT
 * part of the free LETTER_TYPES list — the free generator keeps its three
 * letters, and the pack adds these two letters (each in a BC and an
 * Ontario variant) plus the per-letter extras in PACK_EXTRAS below.
 * Draft wording only, same as the free letters: the owner should check
 * the letter against their own documents before sending.
 */
export type PackLetterType = "levy-bc" | "levy-on" | "meeting-bc" | "meeting-on";

export const PACK_LETTER_TYPES: { id: PackLetterType; title: string; short: string }[] = [
  {
    id: "levy-bc",
    title: "Challenge a special levy (BC)",
    short: "Ask for the 3/4-vote record and your share calculation — and pay under protest while it's checked.",
  },
  {
    id: "levy-on",
    title: "Challenge a special assessment (Ontario)",
    short: "Ask for the board resolution behind the charge and the calculation of your share.",
  },
  {
    id: "meeting-bc",
    title: "Demand a special general meeting (BC)",
    short: "The written demand owners holding 20% of the votes can make under s. 43.",
  },
  {
    id: "meeting-on",
    title: "Requisition a meeting of owners (Ontario)",
    short: "The requisition owners of 15% of the units can make under s. 46.",
  },
];

/** Build a pack-only letter. Same LetterFields shape as the free letters;
 * for the meeting letters, `detail` is the business to be discussed. */
export function buildPackLetter(type: PackLetterType, f: LetterFields): string {
  const dateStr = f.date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const name = orBlank(f.name, "[Your name]");
  const corp = orBlank(f.corporation, "[Strata / condo corporation]");
  const unit = orBlank(f.unit, "[Unit]");
  const detail = orBlank(f.detail, "[Details]");

  if (type === "levy-bc") {
    // Owners who are not paying yet can delete the under-protest paragraph.
    return `${dateStr}

${corp}
Re: Challenge to special levy — ${unit}

Dear Council,

I am writing about the following special levy:

${detail}

Before I treat this levy as final, please send me:

1. A copy of the resolution authorising the levy and the record of the vote. A special levy must be approved by a 3/4 vote at a general meeting (s. 108(2) of the Strata Property Act).
2. The calculation of my share — my unit entitlement divided by the total unit entitlement, multiplied by the total levy.

If the vote or the calculation does not match the Act and the strata's schedule of unit entitlement, please correct my share and confirm the correction in writing.

To keep my account in good standing while this is resolved — and so that no lien or other collection step is taken against my lot in the meantime — I am paying the levy under protest, without prejudice to this challenge.

Thank you,
${name}`;
  }

  if (type === "levy-on") {
    return `${dateStr}

${corp}
Re: Challenge to special assessment — ${unit}

Dear Board,

I am writing about the following one-time charge added to my common expenses:

${detail}

Ontario has no BC-style levy vote — a charge like this is a special assessment, so its authority comes from the board. Please send me:

1. A copy of the board resolution authorising the assessment.
2. The calculation of my share, based on my proportion of the common expenses.
3. Confirmation of what the status certificate shows for this assessment.

If the resolution or the calculation is wrong, please correct my account and confirm the correction in writing.

I am paying the amount under protest while this is reviewed, so my account stays in good standing.

Thank you,
${name}`;
  }

  if (type === "meeting-bc") {
    return `${dateStr}

${corp}
Re: Demand for a special general meeting — ${unit}

Dear Council,

Under section 43 of the Strata Property Act, the owners signing below — who together hold at least 20% of the strata corporation's votes — demand in writing that the council call a special general meeting.

The business to be dealt with at the meeting is:

${detail}

Please call the meeting and give notice of it as the Act requires. Questions about the wording can be directed to me on behalf of the owners listed below.

[Names, unit numbers and signatures of the owners joining this demand]

Thank you,
${name}`;
  }

  return `${dateStr}

${corp}
Re: Requisition for a meeting of owners — ${unit}

Dear Board,

Under section 46 of the Condominium Act, 1998, the owners signing below — owners of at least 15% of the units — requisition a meeting of owners.

The business to be discussed at the meeting is:

${detail}

Please call the meeting as the Act requires. Questions about the wording can be directed to me on behalf of the owners listed below.

[Names, unit numbers and signatures of the owners joining this requisition]

Thank you,
${name}`;
}

/**
 * Per-letter extras that come with the $15 document pack — the depth the
 * free generator does not offer. One entry per pack letter (the pack holds
 * all four letters: the two free-generator subjects plus the two pack-only
 * letters above). Every deadline, threshold and tribunal named here comes
 * from the verified data elsewhere in this file; the rest is generic good
 * practice (keep a copy, get proof of delivery, ask for refusals in
 * writing).
 */
export interface PackLetterExtras {
  id: "fine" | "records" | "levy" | "meeting";
  title: string;
  blurb: string;
  packOnly: boolean;
  checklist: string[];
  attach: string[];
  ifNo: string[];
}

export const PACK_EXTRAS: PackLetterExtras[] = [
  {
    id: "fine",
    title: "Dispute a strata fine (BC)",
    blurb:
      "The letter asks for the s. 135 particulars and a hearing. The pack adds the timing and the follow-through.",
    packOnly: false,
    checklist: [
      "Send it as soon as the fine lands — ask for the hearing in writing right away; don't wait for the next council meeting.",
      "The strata's side of the clock: written particulars of the complaint, a reasonable chance to answer, and a written decision (s. 135) — the fine isn't final until that process is complete.",
      "A disputed fine can't be put on a lien, so you don't have to pay it to protect your unit while the process runs.",
      "Keep a copy of the letter and proof of when you sent it.",
    ],
    attach: [
      "A copy of the fine notice you received.",
      "The date, bylaw and amount exactly as the notice states them.",
      "Anything that answers the complaint — photos, receipts, or your own dated notes.",
    ],
    ifNo: [
      "If you haven't had one, request a hearing at a council meeting under s. 34.1.",
      "Take the dispute to the Civil Resolution Tribunal — skipping a s. 135 step is the most common reason fines get overturned there.",
    ],
  },
  {
    id: "records",
    title: "Request records (BC & Ontario)",
    blurb:
      "The letter makes the request and starts the clock. The pack adds what to ask for and what a refusal has to look like.",
    packOnly: false,
    checklist: [
      "Put the request in writing and date it — the deadline runs from when the corporation receives it.",
      "BC: records within 2 weeks, bylaws and rules within 1 week (ss. 35–36). Ontario: the board must respond within 30 days (s. 55).",
      "Copies: BC inspection is free and copies cost at most $0.25 a page; Ontario core records delivered electronically are free.",
      "Keep your copy of the request and proof of delivery — that's what the deadline is measured from.",
    ],
    attach: [
      "A specific list of the records — name the documents and the date range you want.",
      "Ontario: the request goes on the CAO's Request for Records form.",
      "Your unit number and the address or email the reply should go to.",
    ],
    ifNo: [
      "Ask for the refusal in writing, with reasons — a corporation that won't produce a record should have to say why.",
      "BC: the Civil Resolution Tribunal can order the records produced.",
      "Ontario: records disputes go to the Condominium Authority Tribunal.",
    ],
  },
  {
    id: "levy",
    title: "Challenge a special levy / assessment (BC & Ontario)",
    blurb:
      "Pack-only letter. It asks for the vote record or board resolution and the share calculation — the two places levies go wrong.",
    packOnly: true,
    checklist: [
      "Send the challenge before the levy's due date, so the dispute is on record before the money is late.",
      "BC: check the vote — a levy needs a 3/4 vote at a general meeting (s. 108(2)). Ontario: there is no owner vote, so check the board's resolution instead.",
      "Check the math yourself: BC, your unit entitlement ÷ the total unit entitlement × the levy. Ontario, your percentage share of the common expenses.",
      "If you pay while challenging, say in the letter that you're paying under protest — in BC that keeps your account in good standing while the challenge is open.",
      "Keep the levy notice, the meeting minutes and your own calculation together.",
    ],
    attach: [
      "A copy of the levy or assessment notice you received.",
      "Your own calculation of your share, showing where it differs from theirs.",
      "The date and result of the vote (BC) or board meeting (Ontario) as you understand them, so they can confirm or correct it.",
    ],
    ifNo: [
      "If they won't send the vote record, minutes or resolution, get them through a records request — the same deadlines apply.",
      "BC: levy disputes can go to the Civil Resolution Tribunal.",
      "Ontario: disputes the CAT can't hear go through mediation and then arbitration (s. 132).",
    ],
  },
  {
    id: "meeting",
    title: "Requisition a meeting (BC & Ontario)",
    blurb:
      "Pack-only letter. It states the business and carries the signature block — the two things a requisition stands or falls on.",
    packOnly: true,
    checklist: [
      "Count the signatures before you send: BC needs owners holding at least 20% of the votes (s. 43); Ontario needs owners of at least 15% of the units (s. 46).",
      "Write the business to be discussed into the requisition itself, in the words you want dealt with — a vague requisition is easy to stall.",
      "Watch for the meeting notice: BC general meetings need at least 2 weeks' written notice; Ontario uses a two-step notice (a preliminary notice, then the notice of meeting).",
      "Keep a copy of the signed requisition and proof of when it was delivered.",
    ],
    attach: [
      "The signature list — each owner's name, unit number and signature.",
      "The exact wording of any resolution you want put to the meeting.",
      "A cover note naming one owner the council or board can contact with questions.",
    ],
    ifNo: [
      "Ask for the refusal in writing and keep it with your copy of the requisition.",
      "BC: meeting disputes can go to the Civil Resolution Tribunal.",
      "Ontario: from July 1, 2027 the CAT can also hear disputes about requisitioning or calling owners' meetings; until then, compliance disputes go through mediation and arbitration (s. 132).",
    ],
  },
];

/** Reserve-fund explainer content for /reserve-fund. */
export const RESERVE_FUND = {
  bc: {
    title: "British Columbia — depreciation report",
    items: [
      "Every strata with 5 or more lots must get a new depreciation report at least every 5 years (since July 1, 2024 — the old 3/4-vote deferral is gone).",
      "The report is a 30-year plan with at least three funding models for the contingency reserve fund (CRF). The strata doesn't have to adopt any of them — check which one, if any, it is actually following.",
      "Every year the strata must put at least 10% of its operating budget into the CRF (since Nov 1, 2023).",
      "Spending from the CRF usually needs a 3/4 vote — but only a majority vote to get a depreciation report or do work the report recommends.",
    ],
  },
  on: {
    title: "Ontario — reserve fund study",
    items: [
      "A Class 1 study is due within 1 year of the corporation being registered. After that, updates at least every 3 years, alternating Class 2 (with a site inspection) and Class 3 (records review, no inspection).",
      "Every study projects at least 30 years. The board must propose a funding plan within 120 days of receiving it, and send owners the Notice of Future Funding (Form 15) within 15 days after that.",
      "The fund may be used only for major repair and replacement of the common elements and assets — not day-to-day costs.",
      "There is no fixed percentage minimum like BC's 10% — the funding plan has to keep the fund adequate for the work the study lists.",
    ],
  },
  redFlags: [
    "The report or study is older than the cycle (5 years BC / 3 years Ontario) or missing entirely.",
    "The funding models all quietly rely on future special levies instead of contributions.",
    "Big items — roof, building envelope, elevator, parkade — are due in the next 5 years while the fund balance is low.",
    "Contributions are at the legal minimum while the report recommends much more.",
    "The status certificate or Form B mentions a levy or assessment that the minutes don't explain.",
  ],
};

/** Meeting-guide table rows for /meetings. */
export const MEETINGS: { label: string; bc: string; on: string }[] = [
  {
    label: "AGM timing",
    bc: "Within 2 months after the fiscal year-end (SPA s. 40)",
    on: "Within 6 months after the fiscal year-end (Condo Act s. 45(2))",
  },
  {
    label: "Notice",
    bc: "At least 2 weeks' written notice; 4 weeks if a winding-up resolution is on the agenda (s. 45)",
    on: "Two notices: preliminary notice at least 20 days before the notice of meeting, then the notice of meeting at least 15 days before the AGM (ss. 45.1, 47)",
  },
  {
    label: "Quorum",
    bc: "Eligible voters holding 1/3 of the votes (2/3 if fewer than 4 lots or owners), in person or by proxy (s. 48)",
    on: "Owners of 25% of the units on the first two attempts, 15% on the third and later attempts (s. 50(1.1))",
  },
  {
    label: "If no quorum",
    bc: "Meeting adjourns to the same day next week; at the adjourned meeting, those present after half an hour are the quorum",
    on: "Try again — later attempts can only vote on matters clearly disclosed in the first notice",
  },
  {
    label: "3/4 vote means",
    bc: "3/4 of the votes cast by eligible voters present or by proxy, excluding abstentions (s. 1) — not 3/4 of all owners",
    on: "Most questions are decided by a majority of votes cast (s. 53); bigger changes (declaration, by-laws) need owner approval at higher thresholds set by the Act",
  },
  {
    label: "Proxies",
    bc: "Must be written and signed (s. 56); anyone can hold one except the strata manager or a strata employee",
    on: "Need not be an owner (s. 52(3)); must be written, signed, and on the CAO form; the corporation keeps proxies and ballots at least 90 days",
  },
  {
    label: "Who can't vote",
    bc: "Owners not entitled to vote under the bylaws or the Act (e.g. an owner who hasn't paid — check your bylaws)",
    on: "An owner whose contributions are 30+ days in arrears can't vote until the arrears are paid (s. 49)",
  },
  {
    label: "Calling a special meeting",
    bc: "Owners holding 20% of the votes can demand a special general meeting in writing (s. 43)",
    on: "Owners of at least 15% of the units can requisition a meeting (s. 46); from December 31, 2026 requisitions use a mandatory CAO form and the board has 20 days to respond",
  },
];

/** Buyer checklist items for /buyer-checklist. */
export const BUYER_CHECKLIST: string[] = [
  "Get the certificate — BC: Form B Information Certificate (max $35 + copying, within 1 week). Ontario: status certificate (max $100, within 10 days). It states the fees, what the unit owes, approved levies, the reserve balance, and any court or tribunal cases.",
  "Read the depreciation report (BC, renewed every 5 years) or the reserve fund study + Form 15 funding notice (Ontario, updated every 3 years). Check the date first — an old report is a warning.",
  "Read 12–24 months of council / board minutes — look for special levies, disputes, insurance claims, and repairs that keep coming back.",
  "Read the bylaws (BC) or the declaration, by-laws and rules (Ontario) — pets, rentals, parking, renovations, and what the building can fine or charge you for.",
  "Check the insurance summary — what's covered, the deductible amount, and whether there have been claims. A big deductible is your risk if your unit causes damage.",
  "Check the budget and financial statements — are reserve contributions being made, are owners in arrears, is there a deficit?",
  "Ask about levies or assessments already approved, proposed, or hinted at — and any litigation or tribunal cases (BC: Civil Resolution Tribunal · Ontario: Condominium Authority Tribunal).",
  "Confirm nothing is owing on the unit — BC: Form F Certificate of Payment. Ontario: the status certificate states arrears. Get your lawyer to review the whole package before subjects come off.",
];

/** Homepage FAQ. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Can my strata fine me?",
    a: "In British Columbia, yes — up to $200 per bylaw breach ($50 per rule), $1,000 a day for a short-term rental breach — but only if the strata follows the section 135 procedure: complaint, written particulars, a chance to answer (including a hearing if you ask), and a written decision. In Ontario, no — condo corporations have no general power to fine. They enforce through compliance orders and chargebacks of costs they actually incurred.",
  },
  {
    q: "Can my strata stop me renting out my unit?",
    a: "In British Columbia, no — rental-restriction bylaws have been invalid since November 24, 2022. In Ontario, no — but your tenant is bound by the declaration, by-laws and rules (s. 119), and within 10 days of signing or renewing a lease you must tell the corporation, give the tenant's name and your address, and give the tenant the documents (s. 83). Short-term rentals are different in both provinces: a building can restrict them.",
  },
  {
    q: "How is a special levy worked out?",
    a: "In British Columbia, a levy shared by unit entitlement needs a 3/4 vote at a general meeting, and your share is your unit entitlement divided by the total unit entitlement, times the total. In Ontario there is no BC-style levy vote — a large one-time charge is usually a special assessment added to your common expenses, so check the board's resolution and the status certificate. Use the levy calculator to work out your share.",
  },
  {
    q: "What should I check before buying a condo?",
    a: "Get the certificate (BC: Form B, max $35, within 1 week; Ontario: status certificate, max $100, within 10 days). Read the depreciation report (BC) or reserve fund study (Ontario) and check its date. Read 12–24 months of minutes, the bylaws or declaration, the insurance summary, and the budget. And get a lawyer to review the package before subjects come off — or get the $39 pre-purchase review.",
  },
  {
    q: "How do I get the building's records?",
    a: "In British Columbia, ask in writing — the strata must make records available within 2 weeks (1 week for bylaws and rules); inspection is free and copies cost at most $0.25 a page. In Ontario, use the CAO's Request for Records form — the board must answer within 30 days, and core records delivered electronically are free. If either province refuses, the tribunal can order the records produced: the CRT in BC, the CAT in Ontario.",
  },
  {
    q: "Which tribunal handles my dispute?",
    a: "In British Columbia, the Civil Resolution Tribunal hears most strata disputes — fines, records, levies, meetings, and a strata's failure to enforce its bylaws. In Ontario, the Condominium Authority Tribunal hears records, pets, vehicles, parking, storage and nuisances (including noise), with fees of $25 to file, $50 for mediation and $125 for adjudication. Other Ontario compliance disputes go through mediation and then arbitration (s. 132). From July 1, 2027 the CAT can also hear disputes about requisitioning or calling owners' meetings, and its compensation limit rises from $25,000 to $50,000.",
  },
];
