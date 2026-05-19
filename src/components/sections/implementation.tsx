"use client";
import React from "react";
import { Check, ArrowRight, ShieldCheck, Zap, BarChart3 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const Implementation = () => {
  const { t } = useLanguage();
  const im = t.implementation;

  const steps = [
    {
      icon: Zap,
      phase: im.phase1,
      label: im.phase1Label,
      title: im.phase1Title,
      description: im.phase1Desc,
      bullets: [im.phase1B1, im.phase1B2],
      highlight: true,
    },
    {
      icon: ShieldCheck,
      phase: im.phase2,
      label: im.phase2Label,
      title: im.phase2Title,
      description: im.phase2Desc,
      bullets: [im.phase2B1, im.phase2B2],
      highlight: false,
    },
    {
      icon: BarChart3,
      phase: im.phase3,
      label: im.phase3Label,
      title: im.phase3Title,
      description: im.phase3Desc,
      bullets: [im.phase3B1, im.phase3B2],
      highlight: false,
    },
  ];

  return (
    <section id="implantacion" className="relative py-28 lg:py-40 overflow-hidden" style={{ background: "var(--fn-bg-alt)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 60% at 0% 60%, color-mix(in srgb, var(--fn-gold) 4%, transparent) 0%, transparent 55%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />

      <div className="container relative z-10 mx-auto px-6 md:px-8 max-w-[1280px]">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-28 items-start">

          <div className="lg:sticky lg:top-28">
            <div className="badge-eyebrow mb-8">
              <ShieldCheck className="h-3.5 w-3.5" />
              {im.eyebrow}
            </div>
            <h2 className="text-[38px] sm:text-[48px] md:text-[58px] font-semibold leading-[1.04] mb-7 tracking-[-0.032em]" style={{ color: "var(--fn-text)" }}>
              {im.heading1}{" "}
              <span style={{ color: "var(--fn-text-faint)" }}>{im.heading2}</span>
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.75] font-light mb-10" style={{ color: "var(--fn-text-muted)" }}>{im.body}</p>

            <div className="flex flex-col gap-0 mb-10" style={{ borderTop: "1px solid var(--fn-border)" }}>
              {steps.map((s, i) => (
                <div key={i} className="flex items-center gap-5 py-4" style={{ borderBottom: "1px solid var(--fn-border)" }}>
                  <span className="text-[11px] font-black uppercase tracking-[0.18em] w-14 shrink-0" style={{ color: s.highlight ? "var(--fn-gold)" : "var(--fn-text-ultra-faint)" }}>{s.phase}</span>
                  <span className="text-[13px] sm:text-[14px] font-medium" style={{ color: s.highlight ? "var(--fn-text-muted)" : "var(--fn-text-faint)" }}>{s.label}</span>
                </div>
              ))}
            </div>

            <a href="/contacto" className="fn-btn-primary w-fit group">
              {im.cta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="text-[13px] mt-4 font-medium" style={{ color: "var(--fn-text-ultra-faint)" }}>{im.ctaNote}</p>
          </div>

          <div style={{ borderTop: "2px solid var(--fn-border)" }}>
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="py-11 md:py-14" style={{ borderBottom: i < steps.length - 1 ? "1px solid var(--fn-border)" : "none" }}>
                  <div className="flex items-center gap-5 mb-6">
                    <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: step.highlight ? "var(--fn-gold-bg-hover)" : "var(--fn-surface)", border: step.highlight ? "1.5px solid var(--fn-gold-border-strong)" : "1px solid var(--fn-border-strong)", color: step.highlight ? "var(--fn-gold)" : "var(--fn-text-faint)" }}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-black uppercase tracking-[0.18em] block mb-1" style={{ color: step.highlight ? "var(--fn-gold)" : "var(--fn-text-ultra-faint)" }}>{step.phase}</span>
                      <h3 className="text-[20px] sm:text-[22px] font-semibold leading-tight" style={{ color: "var(--fn-text)" }}>{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-[15px] sm:text-[16px] leading-[1.75] mb-7" style={{ color: "var(--fn-text-muted)" }}>{step.description}</p>
                  <div className="flex flex-col gap-3.5">
                    {step.bullets.map((b, j) => (
                      <div key={j} className="flex items-start gap-3 text-[14px] sm:text-[15px]" style={{ color: "var(--fn-text-faint)" }}>
                        <Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: step.highlight ? "var(--fn-gold-border-strong)" : "var(--fn-border-strong)" }} />
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Implementation;
