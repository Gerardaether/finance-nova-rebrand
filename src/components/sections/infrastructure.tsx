"use client";
import React from "react";
import { Shield, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const InfrastructureSection = () => {
  const { t } = useLanguage();
  const inf = t.infrastructure;

  const stats = [
    { value: inf.stat1Value, label: inf.stat1Label },
    { value: inf.stat2Value, label: inf.stat2Label },
    { value: inf.stat3Value, label: inf.stat3Label },
  ];

  return (
    <section
      id="infraestructura"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: "var(--fn-bg-alt)" }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 50% at 100% 50%, color-mix(in srgb, var(--fn-gold) 5%, transparent) 0%, transparent 60%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-6 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-24 items-start mb-20 lg:mb-24">
          <div>
            <div className="badge-eyebrow mb-6">
              <Shield className="h-3.5 w-3.5" />
              {inf.eyebrow}
            </div>
            <h2 className="text-[40px] sm:text-[52px] md:text-[64px] font-semibold leading-[1.02] tracking-[-0.035em]" style={{ color: "var(--fn-text)" }}>
              {inf.heading1}{" "}
              <span style={{ color: "var(--fn-text-faint)" }}>{inf.heading2}</span>
            </h2>
          </div>

          <div className="lg:pt-12">
            <p className="text-[18px] sm:text-[20px] leading-[1.75] font-light mb-6" style={{ color: "var(--fn-text-muted)" }}>{inf.body}</p>
            <div className="grid grid-cols-3 gap-0" style={{ borderTop: "1px solid var(--fn-border)", borderBottom: "1px solid var(--fn-border)" }}>
              {stats.map((s, i) => (
                <div key={i} className="py-5 flex flex-col gap-1" style={{ paddingLeft: i > 0 ? "1.5rem" : undefined, borderLeft: i > 0 ? "1px solid var(--fn-border)" : undefined }}>
                  <span className="text-[22px] sm:text-[26px] font-bold tracking-tight" style={{ color: "var(--fn-gold)" }}>{s.value}</span>
                  <span className="text-[12px] sm:text-[13px] font-medium uppercase tracking-wider" style={{ color: "var(--fn-text-ultra-faint)" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 lg:mt-28 grid md:grid-cols-[1.5fr_1fr] gap-12 lg:gap-20 items-center">
          <blockquote className="pl-7" style={{ borderLeft: "3px solid var(--fn-gold)" }}>
            <p className="text-[21px] sm:text-[25px] font-medium italic leading-[1.55]" style={{ color: "var(--fn-text)" }}>
              &ldquo;{inf.quote}&rdquo;
            </p>
          </blockquote>

          <div className="flex flex-col gap-5">
            <p className="text-[16px] sm:text-[17px] leading-[1.7]" style={{ color: "var(--fn-text-muted)" }}>{inf.ctaBody}</p>
            <a href="/contacto" className="fn-btn-primary w-fit group">
              {inf.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;
