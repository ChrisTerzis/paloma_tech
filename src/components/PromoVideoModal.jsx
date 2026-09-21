import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { getPromoVideoSrc } from "../lib/promoVideoSrc.js";

const PROMO_SRC = getPromoVideoSrc();

export function PromoVideoModal({ open, onClose, title, titleId }) {
  const videoRef = useRef(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!open) setLoadError(false);
  }, [open]);

  useLayoutEffect(() => {
    if (!open || loadError) return;
    const v = videoRef.current;
    if (!v) return;

    const tryPlay = () => {
      const p = v.play();
      if (p !== undefined) {
        p.catch(() => {
          /* Autoplay may be blocked; native controls still work */
        });
      }
    };

    tryPlay();
    v.addEventListener("canplay", tryPlay, { once: true });

    return () => {
      v.removeEventListener("canplay", tryPlay);
      v.pause();
      try {
        v.currentTime = 0;
      } catch {
        /* ignore */
      }
    };
  }, [open, loadError]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px]"
        aria-label="Close video"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <h2 id={titleId} className="text-sm font-semibold text-white sm:text-base">
            {title}
          </h2>
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            onClick={onClose}
            aria-label="Close"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="aspect-video bg-black">
          {loadError ? (
            <div className="flex h-full min-h-[12rem] flex-col items-center justify-center gap-3 px-6 text-center text-sm text-white/90">
              <p>We couldn&apos;t load the demo video.</p>
              <p className="max-w-md text-white/70">
                Place your file at{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">public/videos/PalomaTechPromoVideo.mp4</code>{" "}
                (served as <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">/videos/PalomaTechPromoVideo.mp4</code>
                ), then refresh and open again.
              </p>
            </div>
          ) : (
            <video
              ref={videoRef}
              className="h-full w-full"
              src={PROMO_SRC}
              controls
              playsInline
              preload="auto"
              onError={() => setLoadError(true)}
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      </div>
    </div>
  );
}
