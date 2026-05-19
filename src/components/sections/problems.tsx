"use client";
import React from "react";
import { Database, FileClock, UserX, TriangleAlert, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const ProblemsSection = () => {
  const { t } = useLanguage();
  const p = t.problems;

  const problems = [
    { icon: <Database className="h-6 w-6" />, title: p.p1Title, text: p.p1Text },
    { icon: <FileClock className="h-6 w-6" />, title: p.p2Title, text: p.p2Text },
    { icon: <UserX className="h-6 w-6" />, title: p.p3Title, text: p.p3Text },
  ];

  return (
    <section
      id="problemas"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: "var(--fn-bg)" }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 70% at 0% 50%, var(--fn-navy-bg) 0%, transparent 60%)" }} />
      <div className="absolute inset-0 dot-overlay pointer-events-none opacity-25" />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />

      <div className="container relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-28 items-start justify-items-center lg:justify-items-stretch">

          <div className="max-w-lg mx-auto lg:mx-0">
            <div className="badge-eyebrow mb-8">
              <TriangleAlert className="h-3.5 w-3.5" />
              {p.eyebrow}
            </div>

            <h2 className="text-[36px] sm:text-[44px] md:text-[54px] font-semibold leading-[1.05] tracking-[-0.03em] mb-8" style={{ color: "var(--fn-text)" }}>
              {p.heading1}
              <br />
              <span style={{ color: "var(--fn-text-faint)" }}>{p.heading2}</span>
            </h2>

            <p className="text-[17px] sm:text-[18px] leading-[1.7] mb-6 font-light" style={{ color: "var(--fn-text-muted)" }}>{p.body1}</p>

            <p className="inline-flex items-center rounded-full px-4 py-2 text-[13px] sm:text-[14px] uppercase tracking-[0.1em] font-semibold mb-10" style={{ color: "var(--fn-gold)", background: "color-mix(in srgb, var(--fn-gold) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--fn-gold) 35%, transparent)" }}>
              {p.highlight}
            </p>

            <div className="relative pl-6 mb-12" style={{ borderLeft: "2px solid var(--fn-gold)" }}>
              <p className="text-[16px] sm:text-[17px] leading-[1.65]" style={{ color: "var(--fn-text-muted)" }}>{p.body2}</p>
            </div>

            <a href="#flujo" className="inline-flex items-center gap-2 text-[15px] font-semibold group" style={{ color: "var(--fn-gold)" }}>
              {p.cta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="w-full lg:pt-16">
            {problems.map((prob, i) => (
              <div key={prob.title} className="group relative flex gap-7 py-9 first:pt-0 transition-all duration-300" style={{ borderBottom: i !== problems.length - 1 ? "1px solid var(--fn-border)" : "none" }}>
                <div className="shrink-0 flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border-strong)", color: "var(--fn-text-muted)" }}>
                  {prob.icon}
                </div>
                <div className="pt-0.5">
                  <h4 className="text-[20px] sm:text-[22px] font-semibold mb-3 leading-tight" style={{ color: "var(--fn-text)" }}>{prob.title}</h4>
                  <p className="text-[15px] sm:text-[16px] leading-[1.7]" style={{ color: "var(--fn-text-faint)" }}>{prob.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemsSection;
