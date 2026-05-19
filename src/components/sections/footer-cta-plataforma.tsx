"use client";
import React from 'react';
import { ArrowRight, ShieldCheck, Database, History } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

const FooterCTAPlataforma = () => {
  const { t } = useLanguage();
  const fc = t.footerCtaPlataforma;

  const usps = [
    { icon: <Database className="h-4 w-4" />, text: fc.usp1 },
    { icon: <History className="h-4 w-4" />, text: fc.usp2 },
    { icon: <ShieldCheck className="h-4 w-4" />, text: fc.usp3 },
  ];

  return (
    <section
      id="demo"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: 'var(--fn-bg-alt)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 100%, var(--fn-navy-bg) 0%, transparent 65%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1280px] relative z-10">
        <div className="relative overflow-hidden rounded-2xl p-10 md:p-16 lg:p-20" style={{ background: 'var(--fn-surface)', border: '1px solid var(--fn-border-strong)', boxShadow: 'var(--fn-shadow-modal)' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, var(--fn-gold-bg) 0%, transparent 60%)' }} />
          <div className="absolute top-0 left-[20%] right-[20%] h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border-strong), transparent)' }} />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="badge-eyebrow mb-8">
              <span className="glow-dot" />
              {fc.eyebrow}
            </div>

            <h2 className="mb-5 max-w-4xl text-[32px] sm:text-[40px] md:text-[48px] font-semibold leading-[1.1] tracking-tight" style={{ color: 'var(--fn-text)' }}>
              {fc.heading}
            </h2>

            <p className="mb-12 max-w-2xl text-[15px] md:text-[17px] leading-relaxed" style={{ color: 'var(--fn-text-muted)' }}>{fc.body}</p>

            <div className="mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="/contacto" className="fn-btn-primary group w-full sm:w-auto">
                {fc.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6 sm:gap-10 pt-8" style={{ borderTop: '1px solid var(--fn-border)' }}>
              {usps.map((usp, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: 'var(--fn-surface)', border: '1px solid var(--fn-border)', color: 'var(--fn-text-faint)' }}>
                    {usp.icon}
                  </div>
                  <p className="text-[13px] sm:text-[14px] font-medium leading-tight max-w-[200px] text-left" style={{ color: 'var(--fn-text-muted)' }}>{usp.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterCTAPlataforma;
