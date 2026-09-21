import { useEffect, useState } from "react";

const STORAGE_KEY = "paloma_cookie_consent";
const COOKIE_KEY = "paloma_cookie_consent";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

function getCookie(name) {
  const target = `${name}=`;
  const parts = document.cookie.split(";");
  for (const raw of parts) {
    const item = raw.trim();
    if (item.startsWith(target)) {
      return decodeURIComponent(item.slice(target.length));
    }
  }
  return "";
}

function setConsentCookie(value) {
  document.cookie = `${COOKIE_KEY}=${encodeURIComponent(value)}; Max-Age=${COOKIE_MAX_AGE_SECONDS}; Path=/; SameSite=Lax`;
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    try {
      const cookieValue = getCookie(COOKIE_KEY);
      const saved = cookieValue || window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
        return;
      }

      // Keep storage + cookie synced so consent works consistently.
      window.localStorage.setItem(STORAGE_KEY, saved);
      if (!cookieValue) setConsentCookie(saved);
    } catch {
      setVisible(true);
    }
  }, []);

  const close = (decision) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, decision);
      setConsentCookie(decision);
    } catch {
      // Ignore storage errors and just close the popup.
    }
    setVisible(false);
    setPreferencesOpen(false);
  };

  const openPreferences = () => {
    setVisible(false);
    setPreferencesOpen(true);
  };

  const closePreferences = () => {
    setPreferencesOpen(false);
    setVisible(true);
  };

  const savePreferences = () => {
    const decision = JSON.stringify({
      type: "custom",
      essential: true,
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    close(decision);
  };

  if (!visible && !preferencesOpen) return null;

  return (
    <>
      {visible ? (
        <aside
          className="fixed bottom-4 left-4 z-[120] w-[calc(100%-2rem)] max-w-sm rounded-xl border border-slate-200 bg-white p-4 shadow-2xl sm:bottom-6 sm:left-6"
          role="dialog"
          aria-label="Cookie notice"
          aria-live="polite"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700" aria-hidden={true}>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm-2.2 3.5a1.2 1.2 0 1 1-1.2 1.2 1.2 1.2 0 0 1 1.2-1.2Zm6.4 1.2a1.2 1.2 0 1 1-1.2-1.2 1.2 1.2 0 0 1 1.2 1.2ZM8 11.8a1.3 1.3 0 1 1-1.3-1.3A1.3 1.3 0 0 1 8 11.8Zm5.3 5.5a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1Zm4.2-4.2a1.4 1.4 0 1 1-1.4-1.4 1.4 1.4 0 0 1 1.4 1.4Z" />
                </svg>
              </span>
              <h3 className="text-base font-semibold text-slate-900">Cookie Notice</h3>
            </div>
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
              onClick={() => close("dismissed")}
              aria-label="Close cookie popup"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            We use cookies to improve site performance and your experience.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              className="rounded-md bg-navy px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              onClick={() => close("accepted")}
            >
              Accept
            </button>
            <button
              type="button"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              onClick={openPreferences}
            >
              Manage Preferences
            </button>
          </div>
        </aside>
      ) : null}

      {preferencesOpen ? (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/60"
            onClick={closePreferences}
            aria-label="Close cookie preferences"
          />
          <section className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6" role="dialog" aria-modal="true" aria-labelledby="cookie-preferences-title">
            <div className="flex items-start justify-between gap-3">
              <h3 id="cookie-preferences-title" className="text-lg font-semibold text-slate-900">
                Cookie Preferences
              </h3>
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
                onClick={closePreferences}
                aria-label="Close"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Choose which cookies we can use. Essential cookies are always on.
            </p>

            <div className="mt-5 space-y-3">
              <label className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3">
                <span>
                  <span className="block text-sm font-semibold text-slate-900">Essential</span>
                  <span className="block text-xs text-slate-600">Required for basic site functionality.</span>
                </span>
                <input type="checkbox" checked readOnly className="mt-1 h-4 w-4 accent-navy" aria-label="Essential cookies required" />
              </label>
              <label className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3">
                <span>
                  <span className="block text-sm font-semibold text-slate-900">Analytics</span>
                  <span className="block text-xs text-slate-600">Helps us understand site usage.</span>
                </span>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-navy"
                  aria-label="Allow analytics cookies"
                />
              </label>
              <label className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3">
                <span>
                  <span className="block text-sm font-semibold text-slate-900">Marketing</span>
                  <span className="block text-xs text-slate-600">Used for relevant offers and campaigns.</span>
                </span>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-navy"
                  aria-label="Allow marketing cookies"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-md bg-navy px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                onClick={() => close("accepted")}
              >
                Accept All
              </button>
              <button
                type="button"
                className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                onClick={savePreferences}
              >
                Save Preferences
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
