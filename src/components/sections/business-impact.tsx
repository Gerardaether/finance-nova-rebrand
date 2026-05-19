"use client";

import React from "react";
import { TrendingDown, ShieldAlert, Scale } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const BusinessImpactSection = () => {
  const { t } = useLanguage();
  const b = t.businessImpact;

  const impacts = [
    { icon: TrendingDown, title: b.i1Title, level: b.i1Level, effect: b.i1Effect, detail: b.i1Detail },
    { icon: ShieldAlert, title: b.i2Title, level: b.i2Level, effect: b.i2Effect, detail: b.i2Detail },
    { icon: Scale, title: b.i3Title, level: b.i3Level, effect: b.i3Effect, detail: b.i3Detail },
  ];

  return (
    <section
      id="impacto-negocio"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: "var(--fn-bg-alt)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />
      <div className="container relative z-10 mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-14 lg:gap-24 items-start">
          <div>
            <div className="badge-eyebrow mb-8">{b.eyebrow}</div>
            <h2 className="text-[36px] sm:text-[44px] md:text-[54px] font-semibold leading-[1.05] tracking-[-0.03em] mb-8" style={{ color: "var(--fn-text)" }}>{b.heading}</h2>
            <div className="rounded-2xl p-7 md:p-8" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border-strong)" }}>
              <p className="text-[12px] uppercase tracking-[0.14em] font-semibold mb-2" style={{ color: "var(--fn-text-ultra-faint)" }}>{b.lossLabel}</p>
              <p className="text-[44px] md:text-[56px] font-semibold leading-none" style={{ color: "var(--fn-gold)" }}>{b.lossValue}</p>
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--fn-border)" }}>
            {impacts.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="grid md:grid-cols-[1.1fr_1.5fr] gap-6 py-8" style={{ borderBottom: index < impacts.length - 1 ? "1px solid var(--fn-border)" : "none" }}>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-gold)" }}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[20px] font-semibold mb-2" style={{ color: "var(--fn-text)" }}>{item.title}</h3>
                      <p className="text-[11px] uppercase tracking-[0.14em] font-bold" style={{ color: "var(--fn-text-ultra-faint)" }}>{item.level} · {item.effect}</p>
                    </div>
                  </div>
                  <p className="text-[15px] leading-[1.7]" style={{ color: "var(--fn-text-muted)" }}>{item.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessImpactSection;
