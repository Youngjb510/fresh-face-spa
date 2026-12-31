import type { ReactNode } from "react";

import { BOOKING_URL, g } from "~/lib/site";

// Links to sections of the homepage, and to the dedicated pages. On the
// homepage the section links are in-page anchors; everywhere else they go back
// to the homepage first.
const SECTION_LINKS = [
  { id: "about", label: "About" },
  { id: "hours", label: "Hours" },
  { id: "contact", label: "Contact" },
];

export const PAGE_LINKS = [
  { path: "/facial-treatments/", label: "Services" },
  { path: "/facial-for-men/", label: "Facials for men" },
  { path: "/high-end-esthetician/", label: "High-end esthetician" },
  { path: "/gift-cards/", label: "Gift cards" },
  { path: "/how-to-find-us/", label: "How to find us" },
  { path: "/terms/", label: "Terms of service" },
];

function sectionHref(id: string, home: boolean) {
  return home ? `#${id}` : `${g("/")}#${id}`;
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  const navLinks = [
    { href: sectionHref("about", home), label: "About" },
    { href: g("/facial-treatments/"), label: "Services" },
    { href: g("/gift-cards/"), label: "Gift cards" },
    { href: sectionHref("hours", home), label: "Hours" },
    { href: sectionHref("contact", home), label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ivory/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href={home ? "#top" : g("/")}
          className="font-display text-xl font-semibold tracking-tight text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2 rounded"
        >
          Fresh Face <span className="italic text-gold">Spa</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5">
          Book Now
        </a>
      </div>
    </header>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="border-t border-line bg-ivory py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 text-center sm:px-8 md:flex-row md:text-left">
        <div>
          <p className="font-display text-lg font-semibold text-gold">
            Fresh Face <span className="italic text-gold">Spa</span>
          </p>
          <p className="mt-1 text-sm text-mute">
            Boutique esthetician studio · Mission Valley, San Diego
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-mute">
          {SECTION_LINKS.map((l) => (
            <a key={l.id} href={sectionHref(l.id, home)} className="nav-link">
              {l.label}
            </a>
          ))}
          {PAGE_LINKS.map((l) => (
            <a key={l.path} href={g(l.path)} className="nav-link">
              {l.label}
            </a>
          ))}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link font-semibold text-gold"
          >
            Book Now
          </a>
        </nav>
        <p className="text-sm text-faint">© {new Date().getFullYear()} Fresh Face Spa</p>
      </div>
    </footer>
  );
}

// Wrapper for every page other than the homepage.
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-ivory text-ink">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
