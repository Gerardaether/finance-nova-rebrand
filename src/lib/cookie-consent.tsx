"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type CookieCategory = "necessary" | "analytics" | "thirdParty";

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  thirdParty: boolean;
}

export type ConsentStatus = "pending" | "accepted" | "rejected" | "custom";

interface CookieConsentContextValue {
  status: ConsentStatus;
  preferences: CookiePreferences;
  bannerVisible: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  saveCustom: (prefs: Partial<CookiePreferences>) => void;
  openBanner: () => void;
}

const STORAGE_KEY = "fn_cookie_consent";

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  thirdParty: false,
};

const defaultContextValue: CookieConsentContextValue = {
  status: "pending",
  preferences: defaultPreferences,
  bannerVisible: false,
  acceptAll: () => {},
  rejectAll: () => {},
  saveCustom: () => {},
  openBanner: () => {},
};

const CookieConsentContext = createContext<CookieConsentContextValue>(defaultContextValue);

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus>("pending");
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setStatus(parsed.status);
        setPreferences({ ...defaultPreferences, ...parsed.preferences });
        setBannerVisible(false);
      } else {
        setBannerVisible(true);
      }
    } catch {
      setBannerVisible(true);
    }
  }, []);

  const persist = (newStatus: ConsentStatus, newPrefs: CookiePreferences) => {
    setStatus(newStatus);
    setPreferences(newPrefs);
    setBannerVisible(false);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ status: newStatus, preferences: newPrefs, updatedAt: Date.now() })
      );
    } catch {}
  };

  const acceptAll = () =>
    persist("accepted", { necessary: true, analytics: true, thirdParty: true });
  const rejectAll = () =>
    persist("rejected", { necessary: true, analytics: false, thirdParty: false });
  const saveCustom = (prefs: Partial<CookiePreferences>) =>
    persist("custom", { ...preferences, ...prefs, necessary: true });
  const openBanner = () => setBannerVisible(true);

  if (!mounted) return <>{children}</>;

  return (
    <CookieConsentContext.Provider
      value={{ status, preferences, bannerVisible, acceptAll, rejectAll, saveCustom, openBanner }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  return useContext(CookieConsentContext);
}
