import { PROVINCES } from "@/lib/strata";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="text-sm leading-relaxed text-muted">
          <strong className="text-ink">General information, not legal advice.</strong>{" "}
          stratarights.ca gives plain-language information about strata and
          condominium rules in British Columbia and Ontario. Rules change, and
          exemptions apply. Confirm your own situation with the{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href={PROVINCES.BC.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            BC Civil Resolution Tribunal
          </a>{" "}
          or the{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href={PROVINCES.ON.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Ontario Condominium Authority Tribunal
          </a>{" "}
          before acting. Figures shown are the published limits, checked
          December 4, 2026.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          stratarights.ca is a tool, not a blog.{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href="https://rentalrights.ca"
            target="_blank"
            rel="noreferrer"
          >
            RentalRights (rentalrights.ca)
          </a>{" "}
          is the sister site for tenancies — the same model, for renters and
          landlords.{" "}
          <a
            className="font-semibold text-teal underline underline-offset-2"
            href="https://geddit.ca"
            target="_blank"
            rel="noreferrer"
          >
            Geddit (geddit.ca)
          </a>{" "}
          is the companion question-and-answer site.
        </p>
        <p className="mt-6 text-xs text-muted">
          StrataRights is a Caamo Labs project.
        </p>
        <p className="mt-2 text-xs text-muted">
          © 2026 stratarights.ca — Own your unit. Know your building.
        </p>
      </div>
    </footer>
  );
}
