"use client";

import React from "react";
import Image from "next/image";
import { Radar, BrainCircuit, FileText } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const AgentnovaSection = () => {
  const { t } = useLanguage();
  const a = t.agentnovaSection;

  const capabilities = [
    { number: "01", icon: Radar, title: a.cap1Title, text: a.cap1Text },
    { number: "02", icon: BrainCircuit, title: a.cap2Title, text: a.cap2Text },
    { number: "03", icon: FileText, title: a.cap3Title, text: a.cap3Text },
  ];

  return (
    <section
      id="agentnova"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: "var(--fn-bg)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />
      <div className="container relative z-10 mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center mb-12 md:mb-14">
          <div className="max-w-2xl">
            <div className="badge-eyebrow mb-8">{a.eyebrow}</div>
            <h2 className="text-[36px] sm:text-[44px] md:text-[54px] font-semibold leading-[1.05] tracking-[-0.03em] mb-7" style={{ color: "var(--fn-text)" }}>{a.heading}</h2>
            <p className="text-[17px] leading-[1.7] mb-8" style={{ color: "var(--fn-text-muted)" }}>{a.body}</p>
            <div className="rounded-2xl p-7" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border-strong)" }}>
              <p className="text-[12px] uppercase tracking-[0.14em] font-bold mb-2" style={{ color: "var(--fn-text-ultra-faint)" }}>{a.resultLabel}</p>
              <p className="text-[18px] leading-[1.6]" style={{ color: "var(--fn-text)" }}>{a.resultText}</p>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[560px] overflow-hidden rounded-3xl" style={{ border: "1px solid var(--fn-border-strong)", background: "var(--fn-surface)" }}>
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/55293ba2-29ba-492c-9528-c8302156d53f/agentnoa-1772134819797.png?width=2400&height=2400&resize=contain"
              alt="AgentNova"
              width={1120}
              height={1120}
              className="block w-full h-auto"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.number} className="rounded-2xl p-7 h-full" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border-strong)" }}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[11px] font-black tracking-[0.18em]" style={{ color: "var(--fn-gold)" }}>{item.number}</span>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-gold)" }}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-[21px] font-semibold mb-3" style={{ color: "var(--fn-text)" }}>{item.title}</h3>
                <p className="text-[15px] leading-[1.7]" style={{ color: "var(--fn-text-muted)" }}>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AgentnovaSection;
