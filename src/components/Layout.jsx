import { useState } from "react";
import SiteHeader from "./SiteHeader.jsx";
import SiteFooter from "./SiteFooter.jsx";
import BackToTop from "./BackToTop.jsx";
import CookieConsent from "./CookieConsent.jsx";
import LegalModals from "./LegalModals.jsx";
import { LoginModalProvider } from "../context/LoginModalContext.jsx";

export default function Layout({ children }) {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <LoginModalProvider>
      <div className="relative mx-auto min-h-screen w-full max-w-page bg-white" id="top">
        <SiteHeader />
        {children}
        <SiteFooter onOpenTerms={() => setLegalModal("terms")} onOpenPrivacy={() => setLegalModal("privacy")} />
        <BackToTop />
        <CookieConsent />
        <LegalModals active={legalModal} onClose={() => setLegalModal(null)} />
      </div>
    </LoginModalProvider>
  );
}
