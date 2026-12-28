import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, MessageCircle } from "lucide-react";
import { restaurant, whatsappHref } from "@/lib/content";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "The room" },
  { to: "/visit", label: "Visit" },
] as const;

function NavLink({
  to,
  label,
  current,
  onClick,
}: {
  to: "/menu" | "/about" | "/visit";
  label: string;
  current: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center border-b-2 px-1 text-sm font-medium tracking-wide ${
        current
          ? "border-clay text-ink"
          : "border-transparent text-muted hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Link to="/" className="min-w-0" onClick={() => setOpen(false)}>
            <span className="font-display block text-xl leading-none tracking-tight text-ink">
              Pata Pata
            </span>
            <span className="mt-1 block text-xs tracking-wide text-muted">Fox Street · Maboneng</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {links.map((link) => (
              <NavLink key={link.to} {...link} current={path === link.to} />
            ))}
            <Link
              to="/visit"
              hash="book"
              className="tap inline-flex min-h-11 items-center bg-clay px-4 text-sm font-medium text-paper hover:bg-clay-deep"
            >
              Reserve
            </Link>
          </nav>
          <button
            type="button"
            className="tap inline-flex h-11 w-11 items-center justify-center border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
        {open ? (
          <nav id="mobile-nav" className="border-t border-line px-5 py-3 md:hidden" aria-label="Mobile">
            <div className="flex flex-col">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  {...link}
                  current={path === link.to}
                  onClick={() => setOpen(false)}
                />
              ))}
              <Link
                to="/visit"
                hash="book"
                onClick={() => setOpen(false)}
                className="tap mt-3 inline-flex min-h-11 items-center justify-center bg-clay px-4 text-sm font-medium text-paper"
              >
                Reserve a table
              </Link>
            </div>
          </nav>
        ) : null}
      </header>
      <main id="content">{children}</main>
      <footer className="border-t border-line bg-paper-2">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-ink">Pata Pata</p>
            <p className="mt-3 max-w-xs text-sm text-muted">
              African cooking, cocktails and live music at 286 Fox Street, in the Maboneng Precinct.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-medium text-ink">Visit</p>
            <p className="mt-2 text-muted">{restaurant.address}</p>
            <p className="mt-1 text-muted">Open daily, 08:00 – 23:30. Friday can differ.</p>
            <a className="mt-3 inline-flex min-h-11 items-center text-clay" href={`tel:${restaurant.phoneTel}`}>
              {restaurant.phoneDisplay}
            </a>
          </div>
          <div className="text-sm">
            <p className="font-medium text-ink">On this site</p>
            <ul className="mt-2 space-y-1">
              {links.map((link) => (
                <li key={link.to}>
                  <Link className="inline-flex min-h-11 items-center text-muted hover:text-ink" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-6xl px-5 pt-4 pb-24 text-xs text-muted">
            Plates on this site are styled studies of the menu, not photographs of a single service. Printed
            prices can move — the board in the room is the one that counts.
          </p>
        </div>
      </footer>
      <a
        href={whatsappHref("Hello Pata Pata — I would like a table.")}
        target="_blank"
        rel="noreferrer"
        className="tap fixed bottom-5 right-5 z-50 inline-flex min-h-14 items-center gap-2 bg-ink px-4 text-sm font-medium text-paper shadow-lg hover:bg-clay"
        aria-label="WhatsApp Pata Pata"
      >
        <MessageCircle size={18} aria-hidden />
        WhatsApp
      </a>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <p className="text-xs font-medium tracking-widest text-clay uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl text-ink md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{lede}</p>
      </div>
    </header>
  );
}
