"use client";
import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

const BenefitsSection = () => {
  const { t } = useLanguage();
  const b = t.benefits;

  const outcomes = [
    { step: '01', title: b.outcome1Title, description: b.outcome1Desc },
    { step: '02', title: b.outcome2Title, description: b.outcome2Desc },
    { step: '03', title: b.outcome3Title, description: b.outcome3Desc },
  ];

  const controlPillars = [b.pillar1, b.pillar2, b.pillar3];

  return (
    <section
      id="que-conseguimos"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: 'var(--fn-bg-alt)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 75% 40%, var(--fn-gold-bg) 0%, transparent 65%)' }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)' }}
      />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-14 md:mb-16 text-center">
          <div className="badge-eyebrow mb-6 mx-auto w-fit">{b.eyebrow}</div>
          <h2
            className="text-[32px] sm:text-[40px] md:text-[50px] font-semibold leading-[1.08] tracking-[-0.025em]"
            style={{ color: 'var(--fn-text)' }}
          >
            {b.heading}
          </h2>
          <p className="mt-6 text-[17px] md:text-[18px] leading-relaxed" style={{ color: 'var(--fn-text-faint)' }}>
            {b.subtitle}
          </p>
        </div>

        <div className="grid gap-10 xl:gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="space-y-5 md:space-y-6">
            {outcomes.map((item) => (
              <article
                key={item.step}
                className="rounded-xl p-6 md:p-7"
                style={{
                  background: 'var(--fn-surface)',
                  border: '1px solid var(--fn-border-strong)',
                }}
              >
                <span
                  className="text-[13px] font-semibold tracking-[0.16em]"
                  style={{ color: 'var(--fn-gold)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
                >
                  {item.step}
                </span>
                <h3 className="mt-3 text-[22px] md:text-[24px] font-semibold leading-tight" style={{ color: 'var(--fn-text)' }}>
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] md:text-[16px] leading-7" style={{ color: 'var(--fn-text-muted)' }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div
            className="rounded-2xl p-8 md:p-10 lg:p-12 flex flex-col justify-between"
            style={{
              background: 'linear-gradient(180deg, var(--fn-surface-alt) 0%, var(--fn-bg-alt) 100%)',
              border: '1px solid var(--fn-gold-border)',
              boxShadow: 'var(--fn-shadow-modal)',
            }}
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--fn-gold)' }}>
                {b.institutionalLabel}
              </p>
              <p className="mt-5 text-[30px] md:text-[36px] font-semibold leading-[1.18]" style={{ color: 'var(--fn-text)' }}>
                {b.institutionalQuote}
              </p>

              <ul className="mt-10 space-y-4">
                {controlPillars.map((pillar, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3.5 text-[15px] md:text-[16px] leading-relaxed"
                    style={{ color: 'var(--fn-text-muted)' }}
                  >
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--fn-gold)' }} />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="mt-10 pt-6 flex flex-col gap-4"
              style={{ borderTop: '1px solid var(--fn-border-strong)' }}
            >
              <p className="text-[14px]" style={{ color: 'var(--fn-text-faint)' }}>
                {b.footerNote}
              </p>
              <a href="#roi" className="fn-btn-primary group inline-flex w-full md:w-auto justify-center">
                {b.ctaImpact}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
