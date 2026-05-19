"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { useCookieConsent } from "@/lib/cookie-consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GA_COOKIE_PREFIXES = ["_ga", "_gid", "_gat"];

const CONSENT_GRANTED = {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

const CONSENT_DENIED = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function expireCookie(name: string, domain?: string) {
  const domainSegment = domain ? ` domain=${domain};` : "";
  document.cookie = `${name}=; Max-Age=0; path=/;${domainSegment} SameSite=Lax`;
}

function clearGoogleAnalyticsCookies() {
  const hostname = window.location.hostname;
  const rootDomain = hostname.startsWith("www.") ? hostname.slice(4) : hostname;
  const candidateDomains = Array.from(
    new Set([undefined, hostname, `.${hostname}`, rootDomain, `.${rootDomain}`])
  );

  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter(Boolean)
    .filter(
      (name) =>
        GA_COOKIE_PREFIXES.includes(name) ||
        name.startsWith("_ga_") ||
        name.startsWith("_gat_")
    );

  for (const cookieName of cookieNames) {
    for (const domain of candidateDomains) {
      expireCookie(cookieName, domain);
    }
  }
}

export function GoogleAnalytics() {
  const { preferences } = useCookieConsent();
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (preferences.analytics && GA_ID) {
      setHasLoaded(true);
    }
  }, [preferences.analytics]);

  useEffect(() => {
    if (!GA_ID || typeof window === "undefined") {
      return;
    }

    window[`ga-disable-${GA_ID}`] = !preferences.analytics;

    if (typeof window.gtag === "function") {
      window.gtag(
        "consent",
        "update",
        preferences.analytics ? CONSENT_GRANTED : CONSENT_DENIED
      );
    }

    if (!preferences.analytics) {
      clearGoogleAnalyticsCookies();
    }
  }, [preferences.analytics]);

  if (!GA_ID || !hasLoaded) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          window['ga-disable-${GA_ID}'] = ${preferences.analytics ? "false" : "true"};
          gtag('consent', 'default', {
            analytics_storage: '${preferences.analytics ? "granted" : "denied"}',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            anonymize_ip: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
        `}
      </Script>
    </>
  );
}
