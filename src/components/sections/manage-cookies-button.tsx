"use client";

import { useCookieConsent } from "@/lib/cookie-consent";

export function ManageCookiesButton() {
  const { openBanner } = useCookieConsent();
  return (
    <button
      onClick={openBanner}
      className="hover:text-white/60 transition-colors text-left"
      style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px" }}
    >
      Gestionar cookies
    </button>
  );
}
