"use client";

import React, { useState, useEffect } from "react";
import { Calculator, TrendingUp, Clock, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export default function ROICalculator() {
  const { t } = useLanguage();
  const c = t.calculator;

  const [advisors, setAdvisors] = useState<number>(10);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10);
  const [costPerHour, setCostPerHour] = useState<number>(50);
  const [aumPerAdvisor, setAumPerAdvisor] = useState<number>(5000000);
  const [aumIncreasePercent, setAumIncreasePercent] = useState<number>(15);
  const [averageFeePercent, setAverageFeePercent] = useState<number>(0.67);

  const [hoursSavedYear, setHoursSavedYear] = useState<number>(5200);
  const [annualSalarySavings, setAnnualSalarySavings] = useState<number>(260000);
  const [newFeeIncome, setNewFeeIncome] = useState<number>(50250);
  const [totalAnnualImpact, setTotalAnnualImpact] = useState<number>(310250);

  useEffect(() => {
    const savedHours = advisors * hoursPerWeek * 52;
    const salarySavings = savedHours * costPerHour;
    const extraAumBasis = advisors * aumPerAdvisor * (aumIncreasePercent / 100);
    const feesGenerated = extraAumBasis * (averageFeePercent / 100);
    setHoursSavedYear(savedHours);
    setAnnualSalarySavings(salarySavings);
    setNewFeeIncome(feesGenerated);
    setTotalAnnualImpact(salarySavings + feesGenerated);
  }, [advisors, hoursPerWeek, costPerHour, aumPerAdvisor, aumIncreasePercent, averageFeePercent]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);

  return (
    <section
      id="roi"
      className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: 'var(--fn-bg-alt)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, var(--fn-gold-bg) 0%, transparent 60%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)' }} />

      <div className="container px-6 lg:px-8 mx-auto max-w-[1280px] relative z-10">
        <div className="flex flex-col items-center text-center mb-14">
          <div className="badge-eyebrow mb-6">
            <Calculator className="w-3 h-3" />
            {c.eyebrow}
          </div>
          <h2 className="text-[36px] md:text-[48px] font-semibold leading-[1.05] tracking-[-0.025em] mb-4" style={{ color: 'var(--fn-text)' }}>{c.heading}</h2>
          <p className="max-w-xl text-[17px] leading-relaxed" style={{ color: 'var(--fn-text-faint)' }}>{c.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-px rounded-2xl overflow-hidden" style={{ background: 'var(--fn-border)', border: '1px solid var(--fn-border-strong)', boxShadow: 'var(--fn-shadow-modal)' }}>

          {/* Inputs */}
          <div className="p-8 md:p-10" style={{ background: 'var(--fn-surface)' }}>
            <div className="flex items-center gap-3 mb-8 pb-5" style={{ borderBottom: '1px solid var(--fn-border)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--fn-border)', border: '1px solid var(--fn-border-strong)', color: 'var(--fn-text-faint)' }}>
                <Calculator className="w-4 h-4" />
              </div>
              <h3 className="text-[15px] font-semibold" style={{ color: 'var(--fn-text)' }}>{c.inputTitle}</h3>
            </div>

            <div className="space-y-5">
              {[
                { label: c.f1, value: advisors, setter: setAdvisors, step: 1 },
                { label: c.f2, value: hoursPerWeek, setter: setHoursPerWeek, step: 1 },
                { label: c.f3, value: costPerHour, setter: setCostPerHour, step: 1 },
                { label: c.f4, value: aumPerAdvisor, setter: setAumPerAdvisor, step: 1000 },
              ].map((field, i) => (
                <div key={i}>
                  <label className="block text-[12px] font-medium mb-2 uppercase tracking-wider" style={{ color: 'var(--fn-text-faint)' }}>{field.label}</label>
                  <input type="number" step={field.step} value={field.value} onChange={(e) => field.setter(Number(e.target.value))} className="w-full rounded-lg px-4 py-3 text-[13px] focus:outline-none focus:ring-1 transition-all" style={{ background: 'var(--fn-input-bg)', border: '1px solid var(--fn-input-border)', color: 'var(--fn-text)' }} />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium mb-2 uppercase tracking-wider" style={{ color: 'var(--fn-text-faint)' }}>{c.f5}</label>
                  <input type="number" step="0.1" value={aumIncreasePercent} onChange={(e) => setAumIncreasePercent(Number(e.target.value))} className="w-full rounded-lg px-4 py-3 text-[13px] focus:outline-none focus:ring-1 transition-all" style={{ background: 'var(--fn-input-bg)', border: '1px solid var(--fn-input-border)', color: 'var(--fn-text)' }} />
                </div>
                <div>
                  <label className="block text-[12px] font-medium mb-2 uppercase tracking-wider" style={{ color: 'var(--fn-text-faint)' }}>{c.f6}</label>
                  <input type="number" step="0.01" value={averageFeePercent} onChange={(e) => setAverageFeePercent(Number(e.target.value))} className="w-full rounded-lg px-4 py-3 text-[13px] focus:outline-none focus:ring-1 transition-all" style={{ background: 'var(--fn-input-bg)', border: '1px solid var(--fn-input-border)', color: 'var(--fn-text)' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="p-8 md:p-10" style={{ background: 'var(--fn-surface-alt)' }}>
            <div className="flex items-center gap-3 mb-8 pb-5" style={{ borderBottom: '1px solid var(--fn-border)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--fn-gold-bg)', border: '1px solid var(--fn-gold-border)', color: 'var(--fn-gold)' }}>
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="text-[15px] font-semibold" style={{ color: 'var(--fn-text)' }}>{c.outputTitle}</h3>
            </div>

            <div className="space-y-3">
              <div className="px-5 py-4 rounded-xl flex items-center justify-between" style={{ background: 'var(--fn-border)', border: '1px solid var(--fn-border-strong)' }}>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--fn-text-ultra-faint)' }}>{c.r1}</p>
                  <p className="text-[26px] font-bold leading-none" style={{ color: 'var(--fn-text)' }}>
                    {hoursSavedYear.toLocaleString('es-ES')}
                    <span className="text-[14px] font-normal ml-1" style={{ color: 'var(--fn-text-faint)' }}>h</span>
                  </p>
                </div>
                <Clock className="w-4 h-4" style={{ color: 'var(--fn-text-ultra-faint)' }} />
              </div>

              <div className="px-5 py-4 rounded-xl" style={{ background: 'var(--fn-border)', border: '1px solid var(--fn-border-strong)' }}>
                <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--fn-text-ultra-faint)' }}>{c.r2}</p>
                <p className="text-[26px] font-bold leading-none" style={{ color: 'var(--fn-text)' }}>{formatCurrency(annualSalarySavings)}</p>
              </div>

              <div className="px-5 py-4 rounded-xl" style={{ background: 'var(--fn-border)', border: '1px solid var(--fn-border-strong)' }}>
                <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--fn-text-ultra-faint)' }}>{c.r3}</p>
                <p className="text-[26px] font-bold leading-none" style={{ color: 'var(--fn-gold)' }}>{formatCurrency(newFeeIncome)}</p>
              </div>

              <div className="px-5 py-5 rounded-xl relative overflow-hidden" style={{ background: 'var(--fn-gold-bg)', border: '1px solid var(--fn-gold-border-strong)' }}>
                <div className="absolute top-0 left-8 right-8 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border-strong), transparent)' }} />
                <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--fn-gold-border-strong)' }}>{c.r4}</p>
                <p className="text-[36px] font-bold leading-none" style={{ color: 'var(--fn-text)' }}>{formatCurrency(totalAnnualImpact)}</p>
                <div className="mt-3 pt-2.5" style={{ borderTop: '1px solid var(--fn-border)' }}>
                  <span className="text-[10px]" style={{ color: 'var(--fn-text-ultra-faint)' }}>{c.disclaimer}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-xl" style={{ background: 'var(--fn-surface)', border: '1px solid var(--fn-border)' }}>
          <div>
            <p className="text-[14px] font-semibold" style={{ color: 'var(--fn-text)' }}>{c.ctaQuestion}</p>
            <p className="text-[12px]" style={{ color: 'var(--fn-text-faint)' }}>{c.ctaBody}</p>
          </div>
          <a href="/contacto" className="fn-btn-primary shrink-0 group" style={{ fontSize: '13px', padding: '12px 24px' }}>
            {c.ctaBtn}
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
