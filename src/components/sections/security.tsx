"use client";
import React from "react";
import { Shield, Lock, Eye, Key } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const SecuritySection = () => {
  const { t } = useLanguage();
  const s = t.security;

  const features = [
    { icon: Lock, tag: s.f1Tag, title: s.f1Title, description: s.f1Desc },
    { icon: Eye, tag: s.f2Tag, title: s.f2Title, description: s.f2Desc },
    { icon: Shield, tag: s.f3Tag, title: s.f3Title, description: s.f3Desc },
    { icon: Key, tag: s.f4Tag, title: s.f4Title, description: s.f4Desc },
  ];

  const compliance = ["MiFID II", "GDPR", "ISO 27001"];

  return (
    <section
      id="seguridad"
      className="relative overflow-hidden py-14 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px] mt-8 lg:mt-0"
      style={{ background: "var(--fn-bg)" }}
    >
      <div className="absolute inset-0 dot-overlay pointer-events-none opacity-15" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 110%, color-mix(in srgb, var(--fn-gold) 6%, transparent) 0%, transparent 60%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-6 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-end mb-12 lg:mb-16">
          <div>
            <div className="badge-eyebrow mb-5">
              <Shield className="h-3.5 w-3.5" />
              {s.eyebrow}
            </div>
            <h2 className="text-[40px] sm:text-[52px] md:text-[64px] font-semibold leading-[1.02] tracking-[-0.035em]" style={{ color: "var(--fn-text)" }}>
              {s.heading1}{" "}
              <span style={{ color: "var(--fn-gold-bright)" }}>{s.heading2}</span>
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-[18px] sm:text-[20px] leading-[1.75] font-light" style={{ color: "var(--fn-text-muted)" }}>{s.body}</p>
            <div className="flex flex-wrap gap-2.5">
              {compliance.map((b) => (
                <span key={b} className="text-[12px] font-bold uppercase tracking-widest px-4 py-2 rounded-full" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-gold)" }}>{b}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "2px solid var(--fn-border)" }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="group grid md:grid-cols-[1fr_1.8fr] gap-x-12 gap-y-4 py-6 md:py-8 items-start transition-colors duration-200" style={{ borderBottom: "1px solid var(--fn-border)" }}>
                <div className="flex items-start gap-5">
                  <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center mt-0.5" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-gold)" }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-[0.18em] block mb-2" style={{ color: "var(--fn-text-ultra-faint)" }}>{f.tag}</span>
                    <h3 className="text-[18px] sm:text-[20px] font-semibold leading-snug" style={{ color: "var(--fn-text)" }}>{f.title}</h3>
                  </div>
                </div>
                <p className="text-[16px] sm:text-[17px] leading-[1.75] md:pt-1" style={{ color: "var(--fn-text-muted)" }}>{f.description}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mt-8 lg:mt-10">
          <div className="flex items-center gap-3">
            <Lock className="w-4 h-4 shrink-0" style={{ color: "var(--fn-text-ultra-faint)" }} />
            <span className="text-[14px] sm:text-[15px]" style={{ color: "var(--fn-text-faint)" }}>{s.footerNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
