"use client";
import React from "react";
import { useLanguage } from "@/lib/i18n/context";

const StatsManifesto = () => {
  const { t } = useLanguage();
  const s = t.statsManifesto;

  const stats = [
    { stat: s.stat1Stat, title: s.stat1Title, description: s.stat1Desc },
    { stat: s.stat2Stat, title: s.stat2Title, description: s.stat2Desc },
    { stat: s.stat3Stat, title: s.stat3Title, description: s.stat3Desc },
  ];

  return (
    <section className="relative overflow-hidden py-16 md:py-20 lg:py-24" style={{ background: "var(--fn-bg-alt)" }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, var(--fn-gold-border) 35%, var(--fn-gold-border) 65%, transparent 100%)" }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, var(--fn-gold-border) 35%, var(--fn-gold-border) 65%, transparent 100%)" }} />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
        <p className="mb-12 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--fn-gold)" }}>{s.label}</p>

        <div className="divide-y" style={{ borderColor: "var(--fn-border)" }}>
          {stats.map((item, i) => (
            <div key={i} className="group flex flex-col gap-6 py-10 md:flex-row md:items-center md:gap-0 md:py-12 lg:py-14">
              <div className="flex-shrink-0 md:w-[200px] lg:w-[260px]">
                <span className="text-[72px] font-semibold leading-none tracking-[-0.04em] transition-opacity duration-300 group-hover:opacity-100 md:text-[80px] lg:text-[96px]" style={{ color: "var(--fn-gold)", opacity: 0.72, fontVariantNumeric: "tabular-nums" }}>
                  {item.stat}
                </span>
              </div>
              <div className="hidden md:block self-stretch w-px mx-8 lg:mx-12 flex-shrink-0" style={{ background: "var(--fn-gold-border)" }} />
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-12 lg:gap-16 flex-1">
                <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] md:w-[220px] lg:w-[260px] flex-shrink-0 md:text-[24px] lg:text-[26px]" style={{ color: "var(--fn-text)" }}>{item.title}</h3>
                <p className="text-[15px] leading-[1.75] max-w-[540px] md:text-[16px] lg:text-[17px]" style={{ color: "var(--fn-text-muted)" }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsManifesto;
