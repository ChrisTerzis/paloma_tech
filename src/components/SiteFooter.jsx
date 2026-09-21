import { Link } from "react-router-dom";

export default function SiteFooter({ onOpenTerms, onOpenPrivacy }) {
  return (
    <footer className="mt-16 bg-slate-50 px-4 py-12 sm:px-8 lg:px-12">
      <div data-aos="fade-up">
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <div>
            <Link className="inline-flex" to="/">
              <img className="h-10 w-auto max-w-[180px] object-contain" src="/images/Paloma.png" alt="Paloma Tech" width="180" height="40" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              Modern software for drilling and field operations—built by rig crews, for rig crews.
            </p>
            <div className="mt-5 flex gap-3 text-slate-500">
              <a href="#" aria-label="Facebook" className="transition-colors hover:text-navy" onClick={(e) => e.preventDefault()}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="transition-colors hover:text-navy" onClick={(e) => e.preventDefault()}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-navy" onClick={(e) => e.preventDefault()}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Contact</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              105 East Road,
              <br />
              Stephenville, TX 7640
            </p>
            <p className="mt-2 text-sm">
              <a href="mailto:hello@palomatech.net" className="text-blue-600 hover:underline">
                hello@palomatech.net
              </a>
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-4xl border-t border-slate-200 pt-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
            <span>&copy; Paloma Tech 2024. All rights reserved.</span>
            <button
              type="button"
              className="font-medium text-slate-500 underline-offset-2 transition-colors hover:text-slate-700 hover:underline"
              onClick={() => onOpenTerms?.()}
            >
              Terms of Service
            </button>
            <button
              type="button"
              className="font-medium text-slate-500 underline-offset-2 transition-colors hover:text-slate-700 hover:underline"
              onClick={() => onOpenPrivacy?.()}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
