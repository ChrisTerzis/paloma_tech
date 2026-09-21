/** Public promo MP4; works with Vite `base` (e.g. deployed under a subpath). */
export function getPromoVideoSrc() {
  const base = import.meta.env.BASE_URL || "/";
  const path = "videos/PalomaTechPromoVideo.mp4";
  return base.endsWith("/") ? `${base}${path}` : `${base}/${path}`;
}
