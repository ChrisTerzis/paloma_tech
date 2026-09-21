import { useEffect } from "react";
import { TermsOfServiceContent } from "../TermsOfServicePage.jsx";
import { PrivacyPolicyContent } from "../PrivacyPolicyPage.jsx";

export default function LegalModals({ active, onClose }) {
  useEffect(() => {
    if (!active) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, onClose]);

  if (!active) return null;

  const titleId = active === "terms" ? "legal-modal-terms-title" : "legal-modal-privacy-title";

  return (
    <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/60"
        onClick={onClose}
        aria-label="Close"
      />
      <section
        className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="absolute right-3 top-3 z-10 sm:right-4 sm:top-4">
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/90 text-slate-500 shadow-sm ring-1 ring-slate-200/80 transition-colors hover:bg-slate-50 hover:text-slate-700"
            onClick={onClose}
            aria-label="Close legal document"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6">
          {active === "terms" ? <TermsOfServiceContent /> : <PrivacyPolicyContent />}
        </div>
      </section>
    </div>
  );
}
