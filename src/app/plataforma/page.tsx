"use client";
import Navbar from "@/components/sections/navbar";
import SolutionSection from "@/components/sections/solution";
import ModularPlatform from "@/components/sections/modular-platform";
import SecuritySection from "@/components/sections/security";
import Workflow from "@/components/sections/workflow";
import InfrastructureSection from "@/components/sections/infrastructure";
import FooterCTA from "@/components/sections/footer-cta-plataforma";
import Footer from "@/components/sections/footer";
import { useLanguage } from "@/lib/i18n/context";
import {
  ArrowRight,
  Users,
  FileText,
  Target,
  Sparkles,
} from "lucide-react";

export default function PlataformaPage() {
  const { t } = useLanguage();
  const p = t.plataforma;

  return (
    <div className="min-h-screen" style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}>
      <Navbar />

      <main className="lg:snap-y lg:snap-mandatory">
        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden px-6 pt-32 pb-16 md:pt-36 md:pb-20 lg:px-12 lg:pt-[96px] lg:pb-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]">
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 80% 70% at 50% -10%, var(--fn-navy-bg) 0%, transparent 65%)" }}
          />
          <div className="absolute inset-0 grid-overlay pointer-events-none opacity-10" />

          <div className="relative z-10 mx-auto max-w-[1400px] w-full">
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1.55fr)_440px] lg:gap-8 lg:items-center">
              <div className="max-w-3xl lg:max-w-none">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-10" style={{ background: "var(--fn-gold)" }} />
                  <span className="badge-eyebrow !mb-0">{p.eyebrow}</span>
                </div>

                <h1
                  className="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[66px] xl:text-[72px] 2xl:text-[76px] font-semibold leading-[0.98] tracking-[-0.03em] mb-8"
                  style={{ color: "var(--fn-text)" }}
                >
                  {p.heading1}{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, var(--fn-text) 25%, var(--fn-gold) 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {p.heading2}
                  </span>
                </h1>

                <p
                  className="text-[17px] md:text-[20px] leading-[1.65] max-w-2xl font-light mb-12"
                  style={{ color: "var(--fn-text-muted)" }}
                >
                  {p.subtitle}
                </p>

                <div className="flex flex-wrap gap-4">
                  <a href="/contacto" className="fn-btn-primary text-[15px] px-7 py-3.5">
                    {p.ctaPrimary}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href="/agentnova" className="fn-btn-ghost text-[15px] px-7 py-3.5">
                    {p.ctaSecondary}
                  </a>
                </div>
              </div>

              <aside
                className="relative z-20 overflow-hidden rounded-2xl p-5 md:p-6 lg:justify-self-end lg:w-[440px]"
                style={{
                  background: "linear-gradient(180deg, #eef2f8 0%, #e5ebf3 100%)",
                  border: "1px solid rgba(148, 163, 184, 0.55)",
                  boxShadow: "0 16px 34px rgba(6, 10, 20, 0.14)",
                  isolation: "isolate",
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 100% 0%, rgba(198,166,100,0.14) 0%, transparent 52%)" }}
                />

                <div className="relative z-20 space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em]" style={{ color: "#5F6B7D" }}>
                        Finance Nova
                      </p>
                      <h3 className="text-[18px] font-semibold mt-1" style={{ color: "#111827" }}>
                        {p.cardTitle}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: p.chip1Label, text: p.chip1Text },
                      { label: p.chip2Label, text: p.chip2Text },
                      { label: p.chip3Label, text: p.chip3Text },
                    ].map((chip) => (
                      <div
                        key={chip.text}
                        className="rounded-xl px-3 py-2"
                        style={{
                          background: "rgba(255,255,255,0.78)",
                          border: "1px solid rgba(148, 163, 184, 0.42)",
                        }}
                      >
                        <p className="text-[13px] font-semibold" style={{ color: "#111827" }}>
                          {chip.label}
                        </p>
                        <p className="text-[11px]" style={{ color: "#64748B" }}>
                          {chip.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-3">
                    {[
                      { icon: <Users className="w-4 h-4" />, title: p.item1Title, detail: p.item1Detail },
                      { icon: <FileText className="w-4 h-4" />, title: p.item2Title, detail: p.item2Detail },
                      { icon: <Target className="w-4 h-4" />, title: p.item3Title, detail: p.item3Detail },
                      { icon: <Sparkles className="w-4 h-4" />, title: p.item4Title, detail: p.item4Detail },
                    ].map((item) => (
                      <article
                        key={item.title}
                        className="rounded-xl px-4 py-3.5"
                        style={{
                          background: "rgba(255,255,255,0.82)",
                          border: "1px solid rgba(148, 163, 184, 0.38)",
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              background: "rgba(198,166,100,0.16)",
                              border: "1px solid rgba(198,166,100,0.34)",
                              color: "#7A5A1B",
                            }}
                          >
                            {item.icon}
                          </div>
                          <div>
                            <h4 className="text-[14px] font-semibold" style={{ color: "#111827" }}>
                              {item.title}
                            </h4>
                            <p className="text-[12px] leading-relaxed mt-1" style={{ color: "#475569" }}>
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div
                    className="rounded-xl px-4 py-3.5 flex items-center justify-between"
                    style={{
                      background: "rgba(198,166,100,0.18)",
                      border: "1.5px solid rgba(198,166,100,0.5)",
                    }}
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] mb-0.5" style={{ color: "#7A5A1B" }}>
                        {p.complianceLabel}
                      </p>
                      <p className="text-[12px]" style={{ color: "#334155" }}>
                        {p.complianceDetail}
                      </p>
                    </div>
                    <div className="text-[28px] font-bold tracking-tight leading-none" style={{ color: "#c9a84c" }}>
                      100%
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <InfrastructureSection />
        <SolutionSection />
        <ModularPlatform />
        <div className="h-16 md:h-24 lg:hidden" />
        <SecuritySection />
        <Workflow />
        <FooterCTA />
      </main>

      <Footer />
    </div>
  );
}
