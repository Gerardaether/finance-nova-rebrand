"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Shield, ChevronDown, ChevronUp, Info } from "lucide-react";
import { useCookieConsent, CookiePreferences } from "@/lib/cookie-consent";
import { useLanguage } from "@/lib/i18n/context";

interface ToggleProps {
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}

function Toggle({ checked, disabled, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className="relative shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      style={{ background: checked ? "rgb(212,175,55)" : "rgba(255,255,255,0.15)", cursor: disabled ? "not-allowed" : "pointer" }}
    >
      <span className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200" style={{ transform: checked ? "translateX(20px)" : "translateX(0)" }} />
    </button>
  );
}

export function CookieBanner() {
  const { bannerVisible, acceptAll, rejectAll, saveCustom } = useCookieConsent();
  const { t } = useLanguage();
  const ck = t.cookies;

  const [showCustom, setShowCustom] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [prefs, setPrefs] = useState<Omit<CookiePreferences, "necessary">>({
    analytics: false,
    thirdParty: false,
  });

  const CATEGORIES = [
    {
      key: "necessary" as const,
      label: ck.cat1Label,
      required: true,
      description: ck.cat1Desc,
      cookies: [
        { name: "fn_cookie_consent", provider: "Finance Nova", retention: "12 meses" },
        { name: "__session", provider: "Finance Nova", retention: "Sesión" },
      ],
    },
    {
      key: "analytics" as const,
      label: ck.cat2Label,
      required: false,
      description: ck.cat2Desc,
      cookies: [
        { name: "_ga", provider: "Google Analytics", retention: "2 años" },
        { name: "_ga_*", provider: "Google Analytics", retention: "2 años" },
        { name: "_gid", provider: "Google Analytics", retention: "24 horas" },
      ],
    },
    {
      key: "thirdParty" as const,
      label: ck.cat3Label,
      required: false,
      description: ck.cat3Desc,
      cookies: [
        { name: "Resend / formulario de contacto", provider: "Resend Inc.", retention: "Sesión" },
      ],
    },
  ];

  if (!bannerVisible) return null;

  const togglePref = (key: "analytics" | "thirdParty") => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    saveCustom({ ...prefs, necessary: true });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9999] p-3 md:p-6">
      <div className="max-w-2xl mx-auto rounded-2xl border border-white/10 overflow-hidden" style={{ background: "rgba(10,10,10,0.97)", backdropFilter: "blur(24px)", boxShadow: "0 0 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.07)" }}>
        <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, transparent, rgb(212,175,55), transparent)" }} />

        <div className="p-5 md:p-6">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 shrink-0" style={{ color: "rgb(212,175,55)" }} />
            <span className="text-sm font-semibold text-white">{ck.title}</span>
          </div>

          <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.6)" }}>
            {ck.body}{" "}
            <Link href="/politica-cookies" className="underline underline-offset-2 transition-colors hover:text-white" style={{ color: "rgb(212,175,55)" }}>
              {ck.policyLink}
            </Link>{" "}
            {ck.bodyEnd}
          </p>

          {showCustom && (
            <div className="mb-5 rounded-xl border border-white/8 overflow-hidden" style={{ background: "rgba(255,255,255,0.02)" }}>
              {CATEGORIES.map((cat, i) => {
                const isLast = i === CATEGORIES.length - 1;
                const enabled = cat.required ? true : prefs[cat.key as "analytics" | "thirdParty"];
                const expanded = expandedCategory === cat.key;

                return (
                  <div key={cat.key} style={!isLast ? { borderBottom: "1px solid rgba(255,255,255,0.06)" } : {}}>
                    <div className="flex items-start gap-3 px-4 py-3.5">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-white">{cat.label}</p>
                          {cat.required && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: "rgba(212,175,55,0.15)", color: "rgb(212,175,55)" }}>
                              {ck.alwaysActive}
                            </span>
                          )}
                        </div>
                        <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{cat.description}</p>

                        <button type="button" onClick={() => setExpandedCategory(expanded ? null : cat.key)} className="flex items-center gap-1 mt-1.5 text-xs transition-colors hover:opacity-80" style={{ color: "rgba(212,175,55,0.8)" }}>
                          <Info className="w-3 h-3" />
                          {expanded ? ck.hideDetail : `${ck.showDetail} ${cat.cookies.length} ${cat.cookies.length > 1 ? ck.cookies : ck.cookie}`}
                          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>

                        {expanded && (
                          <div className="mt-2 rounded-lg overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                            <table className="w-full text-[11px]">
                              <thead>
                                <tr style={{ background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                                  <th className="px-3 py-2 text-left font-semibold" style={{ color: "rgba(255,255,255,0.6)" }}>{ck.colName}</th>
                                  <th className="px-3 py-2 text-left font-semibold" style={{ color: "rgba(255,255,255,0.6)" }}>{ck.colProvider}</th>
                                  <th className="px-3 py-2 text-left font-semibold" style={{ color: "rgba(255,255,255,0.6)" }}>{ck.colRetention}</th>
                                </tr>
                              </thead>
                              <tbody>
                                {cat.cookies.map((c, ci) => (
                                  <tr key={ci} style={ci < cat.cookies.length - 1 ? { borderBottom: "1px solid rgba(255,255,255,0.05)" } : {}}>
                                    <td className="px-3 py-2 font-mono" style={{ color: "rgba(255,255,255,0.75)" }}>{c.name}</td>
                                    <td className="px-3 py-2" style={{ color: "rgba(255,255,255,0.55)" }}>{c.provider}</td>
                                    <td className="px-3 py-2" style={{ color: "rgba(255,255,255,0.55)" }}>{c.retention}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>

                      <Toggle
                        checked={!!enabled}
                        disabled={cat.required}
                        onChange={() => { if (!cat.required) togglePref(cat.key as "analytics" | "thirdParty"); }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <button type="button" onClick={acceptAll} className="flex-1 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:brightness-110" style={{ background: "rgb(212,175,55)", color: "#000" }}>
              {ck.acceptAll}
            </button>

            {showCustom ? (
              <button type="button" onClick={handleSave} className="flex-1 px-5 py-2.5 rounded-lg text-sm font-semibold border transition-all hover:bg-white/5" style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)" }}>
                {ck.savePrefs}
              </button>
            ) : (
              <button type="button" onClick={() => setShowCustom(true)} className="flex-1 px-5 py-2.5 rounded-lg text-sm font-semibold border transition-all hover:bg-white/5 flex items-center justify-center gap-1.5" style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)" }}>
                {ck.customise}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            )}

            <button type="button" onClick={rejectAll} className="flex-1 px-5 py-2.5 rounded-lg text-sm transition-all hover:bg-white/5" style={{ color: "rgba(255,255,255,0.45)" }}>
              {ck.necessary}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
