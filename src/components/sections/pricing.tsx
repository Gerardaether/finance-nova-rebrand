"use client";
import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

const PricingSection = () => {
  const { t } = useLanguage();
  const p = t.pricing;

  const plans = [
    {
      name: p.plan1Name,
      price: '55 €',
      unit: p.unitLabel,
      tag: null,
      productLabel: p.plan1ProductLabel,
      summary: p.plan1Summary,
      features: [p.plan1F1, p.plan1F2, p.plan1F3, p.plan1F4, p.plan1F5, p.plan1F6],
      cta: p.plan1Cta,
      highlighted: false,
    },
    {
      name: p.plan2Name,
      price: '79 €',
      unit: p.unitLabel,
      tag: p.recommended,
      productLabel: p.plan2ProductLabel,
      summary: p.plan2Summary,
      features: [p.plan2F1, p.plan2F2, p.plan2F3, p.plan2F4, p.plan2F5],
      cta: p.plan2Cta,
      highlighted: true,
    },
    {
      name: p.plan3Name,
      price: p.plan3Price,
      unit: '',
      tag: null,
      productLabel: p.plan3ProductLabel,
      summary: p.plan3Summary,
      features: [p.plan3F1, p.plan3F2, p.plan3F3, p.plan3F4, p.plan3F5, p.plan3F6, p.plan3F7],
      cta: p.plan3Cta,
      highlighted: false,
    },
  ];

  const disclaimers = [p.disc1, p.disc2, p.disc3];

  return (
    <section
      id="licencias"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: 'var(--fn-bg)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 100%, var(--fn-navy-bg) 0%, transparent 60%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)' }} />

      <div className="container relative z-10 mx-auto max-w-[1280px] px-8">
        <div className="max-w-5xl mx-auto text-center mb-12 sm:mb-16">
          <div className="badge-eyebrow inline-flex mb-6 sm:mb-8">{p.eyebrow}</div>
          <h2 className="text-[32px] sm:text-[36px] md:text-[48px] font-semibold leading-[1.1] md:leading-[1.05] tracking-[-0.025em] mb-4" style={{ color: 'var(--fn-text)' }}>
            <span className="block mb-2 sm:mb-3">{p.heading1}</span>
            <span className="block">{p.heading2}</span>
          </h2>
          <p className="text-[16px] sm:text-[17px] md:text-[18px] max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--fn-text-faint)' }}>{p.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, i) => (
            <div key={i} className="group relative flex flex-col rounded-2xl overflow-visible transition-all duration-300 fn-card p-6 sm:p-8" style={plan.highlighted ? { background: 'var(--fn-gold-bg)', border: '1px solid var(--fn-gold-border-strong)', boxShadow: 'var(--fn-shadow-glow)' } : {}}>
              {plan.highlighted && <div className="absolute top-0 left-8 right-8 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border-strong), transparent)' }} />}
              {plan.tag && (
                <div className="absolute -top-3.5 left-6">
                  <span className="text-[11px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-widest" style={{ background: 'var(--fn-gold)', color: 'var(--fn-cta-text)' }}>{plan.tag}</span>
                </div>
              )}
              <div className="flex flex-col flex-1 mt-2">
                <h3 className="text-[12px] sm:text-[13px] font-bold uppercase tracking-widest mb-1" style={{ color: plan.highlighted ? 'var(--fn-gold)' : 'var(--fn-text-faint)' }}>{plan.name}</h3>
                <p className="text-[12px] sm:text-[13px] mb-4 leading-snug" style={{ color: plan.highlighted ? 'var(--fn-gold-border-strong)' : 'var(--fn-text-ultra-faint)' }}>{plan.productLabel}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-[40px] sm:text-[46px] font-bold tracking-tight" style={{ color: 'var(--fn-text)' }}>{plan.price}</span>
                  <span className="text-[14px] sm:text-[15px]" style={{ color: 'var(--fn-text-faint)' }}>{plan.unit}</span>
                </div>
                <p className="text-[13px] sm:text-[14px] leading-relaxed mb-6 pb-6" style={{ color: 'var(--fn-text-faint)', borderBottom: '1px solid var(--fn-border)' }}>{plan.summary}</p>
                <div className="flex-1 space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: plan.highlighted ? 'var(--fn-gold-bg-hover)' : 'var(--fn-surface)', border: plan.highlighted ? '1px solid var(--fn-gold-border-strong)' : '1px solid var(--fn-border)' }}>
                        <Check className="h-3 w-3" style={{ color: plan.highlighted ? 'var(--fn-gold)' : 'var(--fn-text-faint)' }} strokeWidth={3} />
                      </div>
                      <span className="text-[13px] sm:text-[14px] leading-snug" style={{ color: 'var(--fn-text-muted)' }}>{feature}</span>
                    </div>
                  ))}
                </div>
                <a href="/contacto" className={`w-full py-3.5 px-6 rounded-lg font-semibold text-[14px] sm:text-[15px] transition-all duration-200 flex items-center justify-center gap-2 group/btn ${plan.highlighted ? 'fn-btn-primary' : 'fn-btn-ghost'}`}>
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row sm:flex-wrap justify-center gap-x-6 gap-y-1.5">
            {disclaimers.map((d, i) => (
              <span key={i} className="text-[12px] sm:text-[13px]" style={{ color: 'var(--fn-text-ultra-faint)' }}>
                {i > 0 && <span className="hidden sm:inline mr-6" style={{ color: 'var(--fn-border)' }}>·</span>}
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
