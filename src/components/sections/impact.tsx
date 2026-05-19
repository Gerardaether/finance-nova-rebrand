"use client";
import React from "react";
import { useLanguage } from "@/lib/i18n/context";

const ImpactSection = () => {
  const { t } = useLanguage();
  const im = t.impact;

  const kpis = [
    { label: im.kpi1Label, value: "-75%", detail: im.kpi1Detail },
    { label: im.kpi2Label, value: "<3 min", detail: im.kpi2Detail },
    { label: im.kpi3Label, value: "+40%", detail: im.kpi3Detail },
    { label: im.kpi4Label, value: "100%", detail: im.kpi4Detail },
  ];

  return (
    <section
      id="impacto"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: "var(--fn-bg)" }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--fn-gold-border) 35%, var(--fn-gold-border) 65%, transparent 100%)",
        }}
      />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="mx-auto max-w-[980px]">
          <header className="max-w-[760px]">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: "var(--fn-gold)" }}
            >
              {im.eyebrow}
            </p>
            <h2
              className="mt-5 text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] md:text-[58px]"
              style={{ color: "var(--fn-text)" }}
            >
              {im.heading}
            </h2>
            <p
              className="mt-6 text-[16px] leading-[1.75] md:text-[19px]"
              style={{ color: "var(--fn-text-muted)" }}
            >
              {im.subtitle}
            </p>
          </header>

          <div
            className="mt-12 border-y md:mt-14"
            style={{ borderColor: "var(--fn-gold-border)" }}
          >
            <div className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {kpis.map((kpi) => (
                <article key={kpi.label} className="px-6 py-8 md:px-7 md:py-10">
                  <p
                    className="text-[44px] font-semibold leading-none tracking-[-0.03em] md:text-[54px]"
                    style={{ color: "var(--fn-text)" }}
                  >
                    {kpi.value}
                  </p>
                  <p
                    className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: "var(--fn-gold)" }}
                  >
                    {kpi.label}
                  </p>
                  <p
                    className="mt-4 text-[14px] leading-[1.6]"
                    style={{ color: "var(--fn-text-muted)" }}
                  >
                    {kpi.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <p
            className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: "var(--fn-text-faint)" }}
          >
            {im.footnote}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
