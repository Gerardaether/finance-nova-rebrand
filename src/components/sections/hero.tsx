"use client";
import React from 'react';
import { ArrowRight, Database, Layers, BrainCircuit, Users, Shield, Lock } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

const HeroSection = () => {
  const { t } = useLanguage();
  const h = t.hero;

  const mapSteps = [
    { icon: <Database className="w-3.5 h-3.5" />, title: h.mapStep1Title, detail: h.mapStep1Detail, state: 'done' },
    { icon: <Layers className="w-3.5 h-3.5" />, title: h.mapStep2Title, detail: h.mapStep2Detail, state: 'active' },
    { icon: <BrainCircuit className="w-3.5 h-3.5" />, title: h.mapStep3Title, detail: h.mapStep3Detail, state: 'active' },
    { icon: <Users className="w-3.5 h-3.5" />, title: h.mapStep4Title, detail: h.mapStep4Detail, state: 'done' },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-[68px] lg:pt-[88px] pb-12 sm:pb-16 lg:pb-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]"
      style={{ background: 'var(--fn-bg)' }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[900px] h-[700px] opacity-30"
          style={{ background: 'radial-gradient(ellipse at 80% 20%, rgba(0,43,73,0.7) 0%, transparent 65%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[500px]"
          style={{ background: 'radial-gradient(ellipse at 20% 80%, var(--fn-gold-bg) 0%, transparent 60%)' }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-40" />

      {/* Gold top accent line */}
      <div
        className="absolute top-[68px] left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border-strong) 40%, var(--fn-gold-border-strong) 60%, transparent)' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1280px] relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 xl:gap-14 items-center py-10 sm:py-14 md:py-16 lg:py-0">

          {/* ─── Left Content ─── */}
          <div className="max-w-[600px] lg:max-w-[720px] xl:max-w-[760px]">
            {/* Eyebrow badge */}
            <div className="badge-eyebrow mb-5 sm:mb-6">
              <span className="glow-dot" />
              {h.eyebrow}
            </div>

            {/* Headline */}
            <h1
              className="text-[32px] min-[390px]:text-[36px] sm:text-[44px] md:text-[50px] lg:text-[50px] xl:text-[56px] font-semibold leading-[1.15] sm:leading-[1.1] lg:leading-[1.08] tracking-[-0.02em] mb-4 sm:mb-5 md:mb-6"
              style={{ color: 'var(--fn-text)' }}
            >
              {h.headline1}{' '}
              <span
                style={{
                  background: 'linear-gradient(95deg, #c9a84c 0%, #e8c96d 50%, #a07830 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {h.headline2}
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] mb-8 sm:mb-10 max-w-[540px]"
              style={{ color: 'var(--fn-text-muted)' }}
            >
              {h.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
              <a href="/contacto" className="fn-btn-primary group text-center">
                {h.ctaPrimary}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="/plataforma#implantacion" className="fn-btn-ghost text-center">
                {h.ctaSecondary}
              </a>
            </div>

            {/* Trust chips */}
            <div
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-8 mt-4"
              style={{ borderTop: '1px solid var(--fn-border)' }}
            >
              {[
                { icon: <Shield className="w-4 h-4" />, text: h.chip1 },
                { icon: <Lock className="w-4 h-4" />, text: h.chip2 },
                { icon: <Database className="w-4 h-4" />, text: h.chip3 },
              ].map((chip, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] sm:text-[14px] font-medium transition-colors"
                  style={{
                    color: 'var(--fn-text-muted)',
                    background: 'var(--fn-surface)',
                    border: '1px solid var(--fn-border)',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}
                >
                  <span style={{ color: 'var(--fn-gold)' }}>{chip.icon}</span>
                  {chip.text}
                </span>
              ))}
            </div>
          </div>

          {/* ─── Right: Platform visual map ─── */}
          <div className="flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            <div
              className="w-full max-w-[500px] xl:max-w-[520px] rounded-xl overflow-hidden"
              style={{
                border: '1px solid var(--fn-border)',
                background: 'var(--fn-surface)',
                boxShadow: 'var(--fn-shadow-modal), 0 0 0 1px var(--fn-gold-bg)',
              }}
            >
              <div
                className="px-4 py-2.5 flex items-center justify-between"
                style={{
                  background: 'var(--fn-chrome)',
                  borderBottom: '1px solid var(--fn-border)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--fn-gold)' }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--fn-border-strong)' }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--fn-border-strong)' }} />
                  </div>
                  <span
                    className="text-[11px] font-semibold tracking-wide ml-2"
                    style={{ color: 'var(--fn-text-faint)' }}
                  >
                    {h.mapTitle}
                  </span>
                </div>
                <span
                  className="flex items-center gap-1.5 text-[10px] font-semibold"
                  style={{ color: 'var(--fn-gold)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--fn-gold)' }} />
                  {h.mapActive}
                </span>
              </div>

              <div className="p-4 space-y-2.5" style={{ background: 'var(--fn-chrome-alt)' }}>
                {mapSteps.map((step, i) => (
                  <div
                    key={i}
                    className="relative rounded-lg border px-3 py-2.5"
                    style={{
                      background: step.state === 'active' ? 'var(--fn-gold-bg)' : 'var(--fn-surface)',
                      borderColor: step.state === 'active' ? 'var(--fn-gold-border-strong)' : 'var(--fn-border)',
                    }}
                  >
                    {i < 3 && (
                      <span
                        className="absolute left-[21px] top-[calc(100%+1px)] h-3 w-px"
                        style={{ background: 'var(--fn-gold-border)' }}
                      />
                    )}
                    <div className="flex items-start gap-3">
                      <div
                        className="rounded-md p-1.5"
                        style={{
                          background: step.state === 'active' ? 'var(--fn-gold-bg-hover)' : 'var(--fn-border)',
                          color: step.state === 'active' ? 'var(--fn-gold)' : 'var(--fn-text-muted)',
                        }}
                      >
                        {step.icon}
                      </div>
                      <div>
                        <p className="text-[12px] font-semibold leading-tight" style={{ color: 'var(--fn-text)' }}>
                          {step.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--fn-text-muted)' }}>
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="px-5 py-3 flex flex-wrap items-center justify-between gap-2"
                style={{
                  borderTop: '1px solid var(--fn-border)',
                  background: 'var(--fn-chrome)',
                }}
              >
                <span className="text-[9px] font-mono tracking-wide" style={{ color: 'var(--fn-text-faint)' }}>
                  {h.mapFooterLeft}
                </span>
                <span className="text-[10px] font-semibold" style={{ color: 'var(--fn-text-muted)' }}>
                  {h.mapFooterRight}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
