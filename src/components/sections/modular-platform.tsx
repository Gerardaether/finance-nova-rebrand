"use client";
import React from "react";
import { Database, BrainCircuit, Leaf, ArrowRight, BarChart3, FileText, Layers, Zap, Eye, MessageSquare, TrendingUp, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

const ModularPlatform = () => {
  const { t } = useLanguage();
  const m = t.modularPlatform;

  const coreFeatures = [
    { icon: BarChart3, label: m.coreF1 },
    { icon: FileText, label: m.coreF2 },
    { icon: ShieldCheck, label: m.coreF3 },
    { icon: Layers, label: m.coreF4 },
  ];

  const esgFeatures = [
    { icon: Eye, title: m.esgF1Title, description: m.esgF1Desc },
    { icon: TrendingUp, title: m.esgF2Title, description: m.esgF2Desc },
    { icon: FileText, title: m.esgF3Title, description: m.esgF3Desc },
  ];

  const agentnovaFeatures = [
    { icon: Zap, label: m.agentF1 },
    { icon: MessageSquare, label: m.agentF2 },
    { icon: FileText, label: m.agentF3 },
    { icon: ShieldCheck, label: m.agentF4 },
  ];

  return (
    <section id="modulos" className="relative overflow-hidden scroll-mt-[88px]" style={{ background: "var(--fn-bg-alt)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 50% -5%, rgba(0,43,73,0.45) 0%, transparent 65%)" }} />
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-[0.07]" />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)" }} />

      {/* Screen 1 */}
      <div className="min-h-screen flex items-center">
        <div className="container relative z-10 mx-auto px-6 lg:px-8 max-w-[1280px] w-full pt-16 pb-8">
          <div className="text-center mb-10 lg:mb-14 max-w-3xl mx-auto">
            <h2 className="text-[38px] sm:text-[48px] md:text-[58px] lg:text-[64px] font-semibold leading-[1.0] tracking-[-0.035em] mb-6" style={{ color: "var(--fn-text)" }}>
              {m.heading1}{" "}
              <span style={{ background: "linear-gradient(135deg, var(--fn-gold-bright) 0%, var(--fn-gold) 60%)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>{m.heading2}</span>
              <br />{m.heading3}
            </h2>
            <p className="text-[16px] sm:text-[18px] leading-[1.7] font-light max-w-2xl mx-auto" style={{ color: "var(--fn-text-muted)" }}>{m.body}</p>
          </div>

          <div className="relative overflow-hidden rounded-2xl" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border-strong)" }}>
            <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none" style={{ background: "radial-gradient(circle at 100% 0%, rgba(212,175,55,0.09) 0%, transparent 60%)" }} />
            <div className="relative z-10 p-8 md:p-10">
              <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--fn-gold-bg-hover)", border: "1.5px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)", boxShadow: "0 0 24px var(--fn-gold-bg)" }}>
                      <Database className="w-5 h-5" />
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em]" style={{ color: "var(--fn-gold)" }}>{m.coreTag}</p>
                  </div>
                  <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] mb-4" style={{ color: "var(--fn-text)" }}>
                    {m.coreTitle1}<br />{m.coreTitle2}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] leading-[1.75]" style={{ color: "var(--fn-text-muted)" }}>{m.coreBody}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {coreFeatures.map((f, i) => {
                    const Icon = f.icon;
                    return (
                      <div key={i} className="flex items-start gap-3 rounded-xl p-4" style={{ background: "var(--fn-surface-hover)", border: "1px solid var(--fn-border)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-gold)" }}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[13px] leading-snug font-medium mt-1" style={{ color: "var(--fn-text-muted)" }}>{f.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screen 2 */}
      <div>
        <div className="container relative z-10 mx-auto px-6 lg:px-8 max-w-[1280px] w-full pb-16">
          <div className="flex flex-col gap-5">

            {/* ESG */}
            <div className="relative overflow-hidden rounded-2xl" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border-strong)" }}>
              <div className="relative z-10 p-8 md:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(22,163,74,0.08)", border: "1.5px solid rgba(22,163,74,0.35)", color: "rgb(22,163,74)" }}>
                      <Leaf className="w-5 h-5" />
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em]" style={{ color: "rgb(22,163,74)" }}>{m.esgTag}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] px-4 py-2 rounded-full w-fit" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)" }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--fn-gold)", boxShadow: "0 0 6px var(--fn-gold)" }} />
                    {m.esgBadge}
                  </span>
                </div>
                <div className="grid lg:grid-cols-[2fr_1fr] gap-10 lg:gap-16 items-start">
                  <div className="flex flex-col gap-3">
                    {esgFeatures.map((f, i) => {
                      const Icon = f.icon;
                      return (
                        <div key={i} className="flex items-start gap-4 rounded-xl p-4" style={{ background: "rgba(22,163,74,0.04)", border: "1px solid rgba(22,163,74,0.18)" }}>
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(22,163,74,0.10)", border: "1px solid rgba(22,163,74,0.28)", color: "rgb(22,163,74)" }}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[14px] font-semibold mb-1" style={{ color: "var(--fn-text)" }}>{f.title}</p>
                            <p className="text-[13px] leading-[1.65]" style={{ color: "var(--fn-text-muted)" }}>{f.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div>
                    <h3 className="text-[26px] sm:text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] mb-4" style={{ color: "var(--fn-text)" }}>
                      {m.esgTitle1}<br />{m.esgTitle2}<br />{m.esgTitle3}
                    </h3>
                    <p className="text-[15px] leading-[1.75]" style={{ color: "var(--fn-text-muted)" }}>{m.esgBody}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AgentNova */}
            <div id="agentnova" className="relative overflow-hidden rounded-2xl" style={{ background: "var(--fn-surface)", border: "1px solid rgba(212,175,55,0.35)", boxShadow: "0 0 48px rgba(212,175,55,0.07), inset 0 1px 0 rgba(212,175,55,0.15)" }}>
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 80% at 100% 50%, rgba(212,175,55,0.07) 0%, transparent 60%)" }} />
              <div className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.6) 50%, transparent 100%)" }} />
              <div className="relative z-10 p-8 md:p-10">
                <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(212,175,55,0.14)", border: "1.5px solid rgba(212,175,55,0.45)", color: "#D4AF37", boxShadow: "0 0 32px rgba(212,175,55,0.18)" }}>
                        <BrainCircuit className="w-5 h-5" />
                      </div>
                      <p className="text-[11px] font-black uppercase tracking-[0.2em]" style={{ color: "var(--fn-gold)" }}>{m.agentTag}</p>
                    </div>
                    <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] mb-4" style={{ color: "var(--fn-text)" }}>
                      {m.agentTitle1}<br />{m.agentTitle2}<br />
                      <span style={{ background: "linear-gradient(90deg, var(--fn-gold-bright), var(--fn-gold))", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>{m.agentTitle3}</span>
                    </h3>
                    <p className="text-[15px] sm:text-[16px] leading-[1.75] mb-6" style={{ color: "var(--fn-text-muted)" }}>{m.agentBody}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-black uppercase tracking-[0.15em] px-4 py-2 rounded-full" style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.35)", color: "var(--fn-gold)" }}>{m.agentPlanBadge}</span>
                      <a href="/agentnova" className="inline-flex items-center gap-2 text-[14px] font-semibold group" style={{ color: "var(--fn-gold)" }}>
                        {m.agentLink}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {agentnovaFeatures.map((f, i) => {
                      const Icon = f.icon;
                      return (
                        <div key={i} className="flex items-start gap-3 rounded-xl p-4" style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.14)" }}>
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.28)", color: "#D4AF37" }}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-[13px] leading-snug font-medium mt-1" style={{ color: "var(--fn-text-muted)" }}>{f.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
              <p className="text-[16px] sm:text-[18px] font-light" style={{ color: "var(--fn-text-muted)" }}>{m.ctaQuestion}</p>
              <a href="/contacto" className="fn-btn-primary text-[15px] px-7 py-3.5 shrink-0">
                {m.ctaBtn}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModularPlatform;
