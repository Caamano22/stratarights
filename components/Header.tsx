import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { href: "/checker", label: "Rights checker" },
  { href: "/levy-calculator", label: "Levy calculator" },
  { href: "/buyer-checklist", label: "Buyer checklist" },
  { href: "/reserve-fund", label: "Reserve fund" },
  { href: "/letter", label: "Letter" },
  { href: "/meetings", label: "Meetings" },
  { href: "/videos", label: "Videos" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="stratarights.ca — home">
          <Logo />
        </Link>
        <nav aria-label="Tools" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-stone-100 hover:text-teal"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#pricing"
          className="rounded-full bg-teal px-4 py-2 text-sm font-bold text-white hover:bg-teal-dark"
        >
          Pricing
        </Link>
      </div>
      <nav
        aria-label="Tools (mobile)"
        className="flex gap-1 overflow-x-auto border-t border-line px-4 py-2 lg:hidden"
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold text-ink/80 hover:bg-stone-100"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
