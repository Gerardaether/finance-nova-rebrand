"use client";
import React from 'react';
import { Layers, Link2, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

const MetricsSection = () => {
  const { t } = useLanguage();
  const m = t.metrics;

  const pillars = [
    { title: m.pillar1Title, description: m.pillar1Desc, icon: <Layers className="w-5 h-5" />, accent: false, capabilities: null as string[] | null },
    { title: m.pillar2Title, description: m.pillar2Desc, icon: <Link2 className="w-5 h-5" />, accent: true, capabilities: null as string[] | null },
    { title: m.pillar3Title, description: m.pillar3Desc, icon: <ShieldCheck className="w-5 h-5" />, accent: false, capabilities: null as string[] | null },
    { title: m.pillar4Title, description: m.pillar4Desc, capabilities: [m.cap1, m.cap2, m.cap3], icon: <Sparkles className="w-5 h-5" />, accent: true },
  ];

  const compliance = [
    { label: m.comp1Label, value: m.comp1Value },
    { label: m.comp2Label, value: m.comp2Value },
    { label: m.comp3Label, value: m.comp3Value },
  ];

  return (
    <section
      id="base-plataforma"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: 'var(--fn-bg-alt)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, var(--fn-navy-bg) 0%, transparent 70%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)' }} />

      <div className="container mx-auto max-w-[1280px] px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="lg:w-5/12 lg:self-center h-fit">
            <div className="badge-eyebrow inline-flex mb-6">{m.eyebrow}</div>
            <h2 className="text-[36px] md:text-[42px] lg:text-[46px] font-semibold tracking-[-0.02em] leading-[1.1] mb-6" style={{ color: 'var(--fn-text)' }}>
              {m.heading}
            </h2>
            <p className="text-[17px] md:text-[18px] leading-[1.6] mb-8" style={{ color: 'var(--fn-text-muted)' }}>
              {m.body}
            </p>
            <a href="#roi" className="inline-flex items-center gap-2 text-[15px] font-semibold transition-colors group" style={{ color: 'var(--fn-gold)' }}>
              {m.cta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="lg:w-7/12">
            <div className="flex flex-col">
              {pillars.map((pillar, i) => (
                <article key={i} className={`flex flex-col sm:flex-row gap-5 items-start py-8 ${i !== 0 ? 'border-t' : ''}`} style={{ borderColor: 'var(--fn-border)' }}>
                  <div className="flex-shrink-0 mt-1 inline-flex w-12 h-12 items-center justify-center rounded-xl" style={{ background: pillar.accent ? 'var(--fn-gold-bg-hover)' : 'var(--fn-surface)', color: pillar.accent ? 'var(--fn-gold)' : 'var(--fn-text-faint)', border: '1px solid var(--fn-border)', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="text-[20px] font-semibold leading-tight mb-2" style={{ color: 'var(--fn-text)' }}>{pillar.title}</h3>
                    <p className="text-[16px] leading-[1.6]" style={{ color: 'var(--fn-text-muted)' }}>{pillar.description}</p>
                    {pillar.capabilities ? (
                      <>
                        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--fn-text-ultra-faint)' }}>{m.capLabel}</p>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {pillar.capabilities.map((cap) => (
                            <span key={cap} className="inline-flex rounded-full px-3 py-1 text-[12px] font-medium" style={{ color: 'var(--fn-text-faint)', background: 'var(--fn-surface)', border: '1px solid var(--fn-border)' }}>{cap}</span>
                          ))}
                        </div>
                      </>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-4 pt-10 flex flex-wrap gap-x-12 gap-y-6" style={{ borderTop: '1px solid var(--fn-border)' }}>
              {compliance.map((item, i) => (
                <div key={i}>
                  <span className="block text-[11px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: 'var(--fn-text-ultra-faint)' }}>{item.label}</span>
                  <span className="text-[15px] font-medium" style={{ color: 'var(--fn-text)' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
