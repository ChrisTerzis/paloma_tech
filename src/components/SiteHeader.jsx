import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLoginModal } from "../context/LoginModalContext.jsx";

function scrollToHash(e, hash) {
  e.preventDefault();
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function NavHashLink({ hash, children, className, onNavigate }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  if (isHome) {
    return (
      <a
        href={hash}
        className={className}
        onClick={(e) => {
          scrollToHash(e, hash);
          onNavigate?.();
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={`/${hash}`} className={className} onClick={() => onNavigate?.()}>
      {children}
    </Link>
  );
}

function MenuIcon({ open }) {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden={true}
    >
      {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
    </svg>
  );
}

const mobileNavLink =
  "block rounded-lg px-3 py-3 text-base font-medium text-slate-800 transition-colors hover:bg-slate-50 hover:text-blue-600";

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openLogin } = useLoginModal();
  const location = useLocation();

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeMobileMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  const openLoginFromMenu = () => {
    closeMobileMenu();
    openLogin();
  };

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`fixed inset-0 z-[45] bg-slate-900/40 transition-opacity duration-300 ease-out lg:hidden ${
          mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={true}
        onClick={closeMobileMenu}
      />
      <div className="relative z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:px-12">
          <Link className="inline-flex shrink-0 items-center" to="/" aria-label="Paloma Tech home">
            <img
              className="h-10 w-auto max-w-[min(180px,45vw)] object-contain"
              src="/images/Paloma.png"
              alt="Paloma Tech"
              width="180"
              height="40"
            />
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-800 lg:flex" aria-label="Primary">
            <NavHashLink hash="#features" className="transition-colors hover:text-blue-600">
              Features
            </NavHashLink>
            <NavHashLink hash="#solutions" className="transition-colors hover:text-blue-600">
              Solutions
            </NavHashLink>
            <NavHashLink hash="#pricing" className="transition-colors hover:text-blue-600">
              Pricing
            </NavHashLink>
            <NavHashLink hash="#testimonials" className="transition-colors hover:text-blue-600">
              Testimonials
            </NavHashLink>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              className="hidden rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep lg:inline-flex"
              onClick={openLogin}
            >
              Log in
            </button>
            <button
              type="button"
              className="-mr-2 inline-flex items-center justify-center rounded-lg p-2 text-slate-800 transition-colors hover:bg-slate-100 lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-nav"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              <MenuIcon open={mobileMenuOpen} />
            </button>
          </div>
        </div>
      </div>
      <div
        id="mobile-primary-nav"
        className={`fixed inset-y-0 right-0 z-[50] flex w-full max-w-sm flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-out will-change-transform lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav
          className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-8 pt-6 sm:px-6"
          aria-label="Mobile primary"
        >
          <NavHashLink hash="#features" className={mobileNavLink} onNavigate={closeMobileMenu}>
            Features
          </NavHashLink>
          <NavHashLink hash="#solutions" className={mobileNavLink} onNavigate={closeMobileMenu}>
            Solutions
          </NavHashLink>
          <NavHashLink hash="#pricing" className={mobileNavLink} onNavigate={closeMobileMenu}>
            Pricing
          </NavHashLink>
          <NavHashLink hash="#testimonials" className={mobileNavLink} onNavigate={closeMobileMenu}>
            Testimonials
          </NavHashLink>
          <button
            type="button"
            className="mt-4 rounded-lg bg-navy px-3 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-navy-deep"
            onClick={openLoginFromMenu}
          >
            Log in
          </button>
        </nav>
      </div>
    </header>
  );
}
