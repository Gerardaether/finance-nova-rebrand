"use client";
import React from "react";
import { Database, Layers, BrainCircuit, Users, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const Workflow = () => {
  const { t } = useLanguage();
  const w = t.workflow;

  const steps = [
    { number: "1", title: w.s1Title, description: w.s1Desc, icon: <Database className="w-6 h-6" />, highlight: false },
    { number: "2", title: w.s2Title, description: w.s2Desc, icon: <Layers className="w-6 h-6" />, highlight: false },
    { number: "3", title: w.s3Title, description: w.s3Desc, icon: <BrainCircuit className="w-6 h-6" />, highlight: true },
    { number: "4", title: w.s4Title, description: w.s4Desc, icon: <Users className="w-6 h-6" />, highlight: false },
    { number: "5", title: w.s5Title, description: w.s5Desc, icon: <CheckCircle2 className="w-6 h-6" />, highlight: false },
  ];

  return (
    <section
      id="flujo"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: "var(--fn-bg)" }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, var(--fn-navy-bg) 0%, transparent 60%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="badge-eyebrow mb-6 inline-block">{w.eyebrow}</div>
          <h2 className="text-[36px] sm:text-[44px] md:text-[54px] font-semibold leading-[1.05] tracking-[-0.03em] mb-6" style={{ color: "var(--fn-text)" }}>
            {w.heading}<br />{w.headingSub}
          </h2>
          <p className="text-[17px] sm:text-[18px] leading-[1.7] font-light max-w-2xl mx-auto" style={{ color: "var(--fn-text-muted)" }}>{w.body}</p>
        </div>

        {/* Desktop */}
        <div className="hidden lg:block">
          <div className="relative mb-2">
            <div className="absolute top-[36px] left-[calc(10%+36px)] right-[calc(10%+36px)] h-px" style={{ background: "linear-gradient(90deg, var(--fn-border), var(--fn-gold-border) 50%, var(--fn-border))" }} />
            <div className="grid grid-cols-5 gap-6 relative">
              {steps.map((step) => (
                <div key={step.number} className="flex flex-col items-center text-center group">
                  <div className="relative z-10 w-[72px] h-[72px] rounded-2xl flex items-center justify-center mb-7 transition-all duration-300 group-hover:-translate-y-2" style={{ background: step.highlight ? "var(--fn-gold-bg-hover)" : "var(--fn-surface)", border: step.highlight ? "1.5px solid var(--fn-gold-border-strong)" : "1px solid var(--fn-border-strong)", color: step.highlight ? "var(--fn-gold)" : "var(--fn-text-faint)", boxShadow: step.highlight ? "0 0 40px var(--fn-gold-bg), 0 8px 24px rgba(0,0,0,0.06)" : "0 4px 16px rgba(0,0,0,0.04)" }}>
                    {step.icon}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] mb-3 block" style={{ color: step.highlight ? "var(--fn-gold)" : "var(--fn-text-ultra-faint)" }}>
                    {w.step} {step.number}
                  </span>
                  <h4 className="text-[18px] xl:text-[19px] font-semibold mb-3 leading-tight" style={{ color: "var(--fn-text)" }}>{step.title}</h4>
                  <p className="text-[14px] xl:text-[15px] leading-[1.65]" style={{ color: "var(--fn-text-muted)" }}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden relative">
          <div className="absolute left-[27px] top-8 bottom-8 w-px" style={{ background: "linear-gradient(180deg, var(--fn-border), var(--fn-gold-border) 50%, var(--fn-border))" }} />
          <div className="space-y-0">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-7 pb-12 last:pb-0">
                <div className="relative z-10 w-14 h-14 rounded-xl shrink-0 flex items-center justify-center" style={{ background: step.highlight ? "var(--fn-gold-bg-hover)" : "var(--fn-surface)", border: step.highlight ? "1.5px solid var(--fn-gold-border-strong)" : "1px solid var(--fn-border-strong)", color: step.highlight ? "var(--fn-gold)" : "var(--fn-text-faint)" }}>
                  {step.icon}
                </div>
                <div className="pt-1 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: step.highlight ? "var(--fn-gold)" : "var(--fn-text-ultra-faint)" }}>
                    {w.step} {step.number}
                  </span>
                  <h4 className="text-[18px] font-semibold mb-2" style={{ color: "var(--fn-text)" }}>{step.title}</h4>
                  <p className="text-[15px] leading-[1.65]" style={{ color: "var(--fn-text-muted)" }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 flex flex-col sm:flex-row items-center justify-center gap-6" style={{ borderTop: "1px solid var(--fn-border)" }}>
          <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
            {steps.map((step, i) => (
              <React.Fragment key={step.title}>
                <span className="text-[14px] font-medium" style={{ color: step.highlight ? "var(--fn-gold)" : "var(--fn-text-faint)" }}>{step.title}</span>
                {i < steps.length - 1 && <span className="text-[12px]" style={{ color: "var(--fn-border-strong)" }}>→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
