"use client";

import React from "react";
import Image from "next/image";
import { Layers, ListChecks, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const SolutionSection = () => {
  const { t } = useLanguage();
  const s = t.solution;

  const pillars = [
    { icon: Layers, title: s.pillar1Title, text: s.pillar1Text },
    { icon: ListChecks, title: s.pillar2Title, text: s.pillar2Text },
    { icon: ShieldCheck, title: s.pillar3Title, text: s.pillar3Text },
  ];

  return (
    <section
      id="solucion"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: "var(--fn-bg-alt)" }}
    >
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-10" />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-12 md:mb-14 text-center">
          <div className="badge-eyebrow mb-6 inline-flex">{s.eyebrow}</div>
          <h2 className="text-[36px] sm:text-[44px] md:text-[54px] font-semibold leading-[1.05] tracking-[-0.03em]" style={{ color: "var(--fn-text)" }}>
            {s.heading}
          </h2>
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/55293ba2-29ba-492c-9528-c8302156d53f-financenova-ai/assets/svgs/logo-white-1.svg"
            alt="Finance Nova"
            width={320}
            height={80}
            className="mt-6 h-10 sm:h-12 md:h-16 lg:h-20 w-auto mx-auto"
            style={{ filter: "brightness(0) saturate(100%)", opacity: 0.95 }}
          />
        </div>

        <div className="max-w-[1080px] mx-auto">
          <p className="text-[17px] leading-[1.7] max-w-[60ch] mx-auto text-center mb-12 md:mb-14" style={{ color: "var(--fn-text-muted)" }}>
            {s.body}
          </p>

          <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-12 md:mb-14">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="rounded-2xl p-7 min-h-[250px] md:min-h-[270px]" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border-strong)" }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-gold)" }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[20px] font-semibold mb-2" style={{ color: "var(--fn-text)" }}>{pillar.title}</h3>
                  <p className="text-[14px] leading-[1.65]" style={{ color: "var(--fn-text-muted)" }}>{pillar.text}</p>
                </article>
              );
            })}
          </div>

          <div className="rounded-2xl p-7 flex flex-col items-center text-center" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)" }}>
            <p className="text-[15px] uppercase tracking-[0.14em] font-bold mb-4" style={{ color: "var(--fn-gold)" }}>{s.diffLabel}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {[s.diff1, s.diff2, s.diff3].map((item) => (
                <span key={item} className="text-[13px] font-semibold px-4 py-2 rounded-full" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-text)" }}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
