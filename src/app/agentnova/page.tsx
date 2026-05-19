"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import { useLanguage } from "@/lib/i18n/context";
import { ArrowRight, BrainCircuit, FileText, Radar, Clock, ShieldCheck, Zap, X, Check, Eye } from "lucide-react";

type Msg = { id: string; role: "user" | "agent"; text: string };
type InsightCard = { id: string; title: string; lines: string[]; badge?: string };

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(16).slice(2)}`;
}

function AgentnovaHeroMock() {
  const { t } = useLanguage();
  const a = t.agentnova;

  const baseMsgs = useMemo<Msg[]>(
    () => [
      { id: uid("m"), role: "user", text: "AgentNova, revisa la cartera de Carlos Martinez (perfil MiFID moderado) y preparame prioridades para hoy." },
      { id: uid("m"), role: "agent", text: "Vigilancia 24/7: detecto deriva de asignacion (+2,8 pp en renta variable USA) y riesgo sectorial en tecnologia (22,6%)." },
      { id: uid("m"), role: "agent", text: "Fondos monitorizados: Fundsmith Equity Fund, M&G Optimal Income Fund y Fidelity Global Dividend Fund." },
      { id: uid("m"), role: "agent", text: "Simulacion lista: rebalanceo sugerido, comentario de mercado y borrador de informe mensual auditable para validacion." },
    ],
    []
  );

  const baseCards = useMemo<InsightCard[]>(
    () => [
      { id: uid("c"), title: "Cliente: Carlos Martinez", badge: "Live", lines: ["Patrimonio: 1.284.000 EUR", "Volatilidad 1a: 6,7%", "YTD: +4,5%"] },
      { id: uid("c"), title: "Agentes ejecutados", badge: "AgentNova", lines: ["Portfolio Analyst: riesgo, concentracion y deriva", "Product Specialist: revision de fondos y alternativas", "Investment Advisor: propuesta y narrativa para cliente"] },
      { id: uid("c"), title: "Output de simulacion", badge: "Ready", lines: ["Brief ejecutivo", "Propuesta de rebalanceo", "Informe mensual con trazabilidad"] },
    ],
    []
  );

  const [msgs, setMsgs] = useState<Msg[]>(baseMsgs.slice(0, 1));
  const [cards, setCards] = useState<InsightCard[]>([]);
  const [typing, setTyping] = useState(false);
  const stepRef = useRef(0);

  useEffect(() => {
    const script: Array<{ type: "msg" | "card"; index: number }> = [
      { type: "msg", index: 1 }, { type: "card", index: 0 },
      { type: "msg", index: 2 }, { type: "card", index: 1 },
      { type: "msg", index: 3 }, { type: "card", index: 2 },
    ];
    const tick = () => {
      if (stepRef.current >= script.length) {
        stepRef.current = 0; setMsgs(baseMsgs.slice(0, 1)); setCards([]); setTyping(false); return;
      }
      const action = script[stepRef.current];
      if (action.type === "msg") {
        setTyping(true);
        const messageToAdd = baseMsgs[action.index];
        setTimeout(() => { setMsgs((prev) => [...prev, { ...messageToAdd, id: uid("m") }].slice(-6)); setTyping(false); }, 600);
      } else {
        const cardToAdd = baseCards[action.index];
        setCards((prev) => [...prev, { ...cardToAdd, id: uid("c") }].slice(-3));
      }
      stepRef.current += 1;
    };
    const interval = setInterval(tick, 2000);
    return () => clearInterval(interval);
  }, [baseMsgs, baseCards]);

  return (
    <div className="mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px]">
      <div
        className="relative mx-auto aspect-[9/16] w-full rounded-[40px] border p-[8px]"
        style={{ borderColor: "#0f1b2d", background: "linear-gradient(180deg, #1a2b3f 0%, #0b1524 100%)", boxShadow: "0 24px 56px rgba(8, 16, 28, 0.45)" }}
      >
        <div className="absolute left-1/2 top-[8px] z-10 h-[18px] w-[110px] -translate-x-1/2 rounded-full bg-[#0a111d]/90" />
        <div className="relative h-full w-full overflow-hidden rounded-[32px]" style={{ background: "#ffffff" }}>
          <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: "#dbe3ee", background: "#f8fbff" }}>
            <div className="text-xs font-semibold text-[#10233a]">{a.mockHeader}</div>
            <div className="text-[11px] text-[#4b5f79]">{a.mockSubheader}</div>
          </div>
          <div className="px-3 pt-3">
            <AnimatePresence mode="popLayout">
              {cards.map((card) => (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.985 }}
                  transition={{ duration: 0.28 }}
                  className="mb-2.5 rounded-2xl border p-3"
                  style={{ borderColor: "#d5deea", background: "#f7f9fc" }}
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <div className="text-[11px] font-semibold text-[#10233a]">{card.title}</div>
                    {card.badge ? <span className="rounded-full border px-2 py-0.5 text-[9px]" style={{ borderColor: "#e6c979", color: "#6a4b00", background: "#fff8e6" }}>{card.badge}</span> : null}
                  </div>
                  <ul className="space-y-1 text-[10px] text-[#40536b]">
                    {card.lines.map((line) => <li key={line}>• {line}</li>)}
                  </ul>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
          <div className="absolute bottom-0 left-0 right-0 border-t px-3 pb-3 pt-2.5" style={{ borderColor: "#dbe3ee", background: "#fbfdff" }}>
            <div className="space-y-1.5">
              <AnimatePresence initial={false}>
                {msgs.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.24 }}
                    className={["max-w-[92%] rounded-2xl px-2.5 py-2 text-[11px] leading-[1.35]", msg.role === "user" ? "ml-auto" : "mr-auto border text-[#1f334d]"].join(" ")}
                    style={msg.role === "user" ? { background: "linear-gradient(180deg, var(--fn-gold-bright) 0%, var(--fn-gold) 100%)", color: "#0b1624" } : { borderColor: "#d5deea", background: "#f2f6fb" }}
                  >
                    {msg.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] text-[#4b5f79]" style={{ borderColor: "#d5deea", background: "#f5f8fd" }}>
                  <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-[#d8b459]" />
                  <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-[#d8b459] [animation-delay:120ms]" />
                  <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-[#d8b459] [animation-delay:240ms]" />
                  <span className="ml-1">{a.mockSimulating}</span>
                </motion.div>
              ) : null}
            </div>
            <div className="mt-2.5 rounded-xl border px-2.5 py-2 text-[10px] text-[#52657d]" style={{ borderColor: "#d5deea", background: "#f3f7fc" }}>
              {a.mockInput}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 inline-flex rounded-full px-4 py-2 text-[12px] font-semibold tracking-[0.08em]" style={{ border: "1px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)", background: "var(--fn-gold-bg)" }}>
        {a.mockTag}
      </div>
    </div>
  );
}

function BentoSection() {
  const { t } = useLanguage();
  const a = t.agentnova;

  const bentoItems = [
    { icon: Radar, label: "24/7", title: a.bento1Title, text: a.bento1Text, large: true },
    { icon: Zap, label: null, title: a.bento2Title, text: a.bento2Text, large: false },
    { icon: Clock, label: null, title: a.bento3Title, text: a.bento3Text, large: false },
    { icon: FileText, label: null, title: a.bento4Title, text: a.bento4Text, large: false },
    { icon: ShieldCheck, label: null, title: a.bento5Title, text: a.bento5Text, large: false },
    { icon: BrainCircuit, label: null, title: a.bento6Title, text: a.bento6Text, large: false },
  ];

  const [large, small] = [bentoItems[0], bentoItems.slice(1)];
  const LargeIcon = large.icon;

  return (
    <section id="agentnova-bento" className="px-6 py-16 md:py-24 lg:px-10 lg:min-h-screen lg:snap-start lg:flex lg:items-center" style={{ background: "var(--fn-bg-alt)" }}>
      <div className="container mx-auto w-full max-w-[1280px]">
        <div className="mb-10 max-w-2xl">
          <div className="badge-eyebrow mb-5">{a.bentoEyebrow}</div>
          <h2 className="text-[28px] font-semibold leading-[1.15] md:text-[38px] tracking-[-0.02em]">
            {a.bentoHeading1}<br />
            <span style={{ color: "var(--fn-gold)" }}>{a.bentoHeading2}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          <div
            className="relative overflow-hidden rounded-3xl p-8 md:col-span-2 md:row-span-2 flex flex-col justify-between min-h-[320px]"
            style={{ background: "linear-gradient(135deg, var(--fn-surface) 0%, var(--fn-surface-hover) 100%)", border: "1px solid var(--fn-gold-border)", boxShadow: "var(--fn-shadow-glow)" }}
          >
            <div>
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)" }}>
                <LargeIcon className="h-7 w-7" />
              </div>
              <div className="mb-3 text-[56px] font-black leading-none tracking-[-0.04em]" style={{ color: "var(--fn-gold)" }}>{large.label}</div>
              <h3 className="mb-3 text-[24px] font-semibold leading-[1.2]" style={{ color: "var(--fn-text)" }}>{large.title}</h3>
              <p className="text-[16px] leading-[1.7] max-w-sm" style={{ color: "var(--fn-text-muted)" }}>{large.text}</p>
            </div>
            <div className="mt-6 inline-flex self-start rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.1em] uppercase" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)" }}>
              {a.bento1Tag}
            </div>
          </div>
          {small.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glow-card rounded-2xl p-6 flex flex-col gap-4 min-h-[160px]">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl self-start" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)", color: "var(--fn-gold)" }}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="mb-1.5 text-[15px] font-semibold leading-[1.25]" style={{ color: "var(--fn-text)" }}>{item.title}</h3>
                  <p className="text-[13px] leading-[1.65]" style={{ color: "var(--fn-text-muted)" }}>{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  const { t } = useLanguage();
  const a = t.agentnova;

  const beforeAfterRows = [
    { without: a.baRow1Without, with: a.baRow1With },
    { without: a.baRow2Without, with: a.baRow2With },
    { without: a.baRow3Without, with: a.baRow3With },
    { without: a.baRow4Without, with: a.baRow4With },
    { without: a.baRow5Without, with: a.baRow5With },
    { without: a.baRow6Without, with: a.baRow6With },
  ];

  return (
    <section id="agentnova-before-after" className="px-6 py-16 md:py-24 lg:px-10 lg:min-h-screen lg:snap-start lg:flex lg:items-center" style={{ background: "var(--fn-bg)" }}>
      <div className="container mx-auto w-full max-w-[1280px]">
        <div className="mb-12 text-center mx-auto max-w-2xl">
          <div className="badge-eyebrow mb-5 inline-block">{a.baEyebrow}</div>
          <h2 className="text-[28px] font-semibold leading-[1.15] md:text-[38px] tracking-[-0.02em] mb-4">
            {a.baHeading1}<br />
            <span style={{ color: "var(--fn-gold)" }}>{a.baHeading2}</span>
          </h2>
          <p className="text-[16px] leading-[1.7]" style={{ color: "var(--fn-text-muted)" }}>{a.baSubtitle}</p>
        </div>

        <div className="grid grid-cols-[1fr_1fr] md:grid-cols-[1fr_48px_1fr] gap-0 mb-4 px-1">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--fn-border-strong)", color: "var(--fn-text-faint)" }}>
              <X className="h-3 w-3" />{a.baWithout}
            </div>
          </div>
          <div className="hidden md:block" />
          <div className="flex items-center justify-end md:justify-start gap-2">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)" }}>
              <Check className="h-3 w-3" />{a.baWith}
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--fn-border)" }}>
          {beforeAfterRows.map((row, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] group" style={{ borderBottom: i < beforeAfterRows.length - 1 ? "1px solid var(--fn-border)" : "none" }}>
              <div className="px-6 py-5 flex items-start gap-3 transition-colors duration-200" style={{ background: "var(--fn-surface-alt)" }}>
                <div className="mt-1 shrink-0 h-5 w-5 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <X className="h-2.5 w-2.5" style={{ color: "var(--fn-text-faint)" }} />
                </div>
                <p className="text-[14px] leading-[1.65]" style={{ color: "var(--fn-text-faint)" }}>{row.without}</p>
              </div>
              <div className="hidden md:flex items-center justify-center" style={{ background: "var(--fn-surface)" }}>
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 group-hover:scale-110" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)" }}>→</div>
              </div>
              <div className="px-6 py-5 flex items-start gap-3 transition-colors duration-200 group-hover:bg-[var(--fn-surface-hover)]" style={{ background: "var(--fn-surface)" }}>
                <div className="mt-1 shrink-0 h-5 w-5 rounded-full flex items-center justify-center" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border)" }}>
                  <Check className="h-2.5 w-2.5" style={{ color: "var(--fn-gold)" }} />
                </div>
                <p className="text-[14px] leading-[1.65] font-medium" style={{ color: "var(--fn-text)" }}>{row.with}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between" style={{ background: "var(--fn-gold-bg)", border: "1px solid var(--fn-gold-border-strong)" }}>
          <p className="text-[15px] font-medium" style={{ color: "var(--fn-text)" }}>{a.baCallout}</p>
          <a href="/contacto" className="fn-btn-primary shrink-0">
            {a.baCtaPrimary}<ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function AgentnovaPage() {
  const { t } = useLanguage();
  const a = t.agentnova;

  return (
    <div className="min-h-screen" style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}>
      <Navbar />

      <main className="pt-[68px] lg:snap-y lg:snap-mandatory">
        <section id="agentnova-hero" className="relative overflow-hidden px-6 py-16 md:py-20 lg:px-10 lg:min-h-screen lg:snap-start lg:flex lg:items-center" style={{ background: "var(--fn-bg)" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 72% 62% at 50% 0%, var(--fn-navy-bg) 0%, transparent 72%)" }} />
          <div className="container relative z-10 mx-auto w-full max-w-[1280px]">
            <div className="grid items-center gap-10 lg:grid-cols-[1.42fr_0.58fr] lg:gap-8">
              <div>
                <h1 className="mb-7 max-w-3xl text-left text-[42px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[54px] md:text-[64px] lg:text-[70px]" style={{ color: 'var(--fn-text)' }}>
                  <span style={{ background: 'linear-gradient(95deg, #c9a84c 0%, #e8c96d 50%, #a07830 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {a.heroHeading1}
                  </span>
                  {' '}{a.heroHeading2}<br />{a.heroHeading3}
                </h1>
                <p className="mb-8 max-w-3xl text-[17px] leading-[1.7] md:text-[18px]" style={{ color: "var(--fn-text-muted)" }}>
                  {a.heroSubtitle}
                </p>
                <ul className="mb-9 space-y-3">
                  {[a.bullet1, a.bullet2, a.bullet3, a.bullet4].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-[15px] leading-[1.65]" style={{ color: "var(--fn-text-muted)" }}>
                      <span className="mt-1 h-2 w-2 rounded-full" style={{ background: "var(--fn-gold)" }} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-4 flex flex-wrap gap-3">
                  <a href="/contacto" className="fn-btn-primary">
                    {a.ctaPrimary}<ArrowRight className="h-4 w-4" />
                  </a>
                </div>
                <p className="text-[13px]" style={{ color: "var(--fn-text-faint)" }}>{a.implNote}</p>
              </div>
              <AgentnovaHeroMock />
            </div>
          </div>
        </section>

        <BentoSection />
        <BeforeAfterSection />

        <section id="agentnova-agentes" className="px-6 py-20 md:py-28 lg:px-10 lg:min-h-screen lg:snap-start lg:flex lg:items-center" style={{ background: "var(--fn-bg)" }}>
          <div className="container mx-auto w-full max-w-[1280px]">
            <div className="mb-20 text-center mx-auto max-w-2xl">
              <div className="mb-5 inline-flex rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase" style={{ border: "1px solid var(--fn-gold-border-strong)", color: "var(--fn-gold)", background: "var(--fn-gold-bg)" }}>
                {a.agentesTag}
              </div>
              <h2 className="mb-4 text-[32px] font-semibold leading-[1.1] md:text-[46px]">
                {a.agentesHeading1}<br />{a.agentesHeading2}
              </h2>
              <p className="text-[16px] leading-[1.75]" style={{ color: "var(--fn-text-muted)" }}>{a.agentesSubtitle}</p>
            </div>

            <div className="grid gap-px md:grid-cols-3" style={{ background: "var(--fn-border-strong)" }}>
              {[
                { step: "01", verb: a.step1Verb, desc: a.step1Desc },
                { step: "02", verb: a.step2Verb, desc: a.step2Desc },
                { step: "03", verb: a.step3Verb, desc: a.step3Desc },
              ].map((item) => (
                <div key={item.step} className="flex flex-col gap-6 p-8 md:p-10" style={{ background: "var(--fn-bg)" }}>
                  <span className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: "var(--fn-gold)" }}>{item.step}</span>
                  <div className="w-8 h-px" style={{ background: "var(--fn-gold)" }} />
                  <h3 className="text-[26px] md:text-[30px] font-semibold leading-none" style={{ color: "var(--fn-text)" }}>{item.verb}</h3>
                  <p className="text-[15px] leading-[1.7]" style={{ color: "var(--fn-text-muted)" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="agentnova-demo" className="relative overflow-hidden py-16 md:py-20 lg:py-0 lg:min-h-screen lg:snap-start lg:flex lg:items-center scroll-mt-[88px]" style={{ background: 'var(--fn-bg-alt)' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 100%, var(--fn-navy-bg) 0%, transparent 65%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border) 50%, transparent)' }} />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1280px] relative z-10">
            <div className="relative overflow-hidden rounded-2xl p-10 md:p-16 lg:p-20" style={{ background: 'var(--fn-surface)', border: '1px solid var(--fn-border-strong)', boxShadow: 'var(--fn-shadow-modal)' }}>
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, var(--fn-gold-bg) 0%, transparent 60%)' }} />
              <div className="absolute top-0 left-[20%] right-[20%] h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--fn-gold-border-strong), transparent)' }} />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="badge-eyebrow mb-8">
                  <span className="glow-dot" />{a.demoEyebrow}
                </div>
                <h2 className="mb-5 max-w-4xl text-[32px] sm:text-[40px] md:text-[48px] font-semibold leading-[1.1] tracking-tight" style={{ color: 'var(--fn-text)' }}>
                  {a.demoHeading}
                </h2>
                <p className="mb-12 max-w-2xl text-[15px] md:text-[17px] leading-relaxed" style={{ color: 'var(--fn-text-muted)' }}>
                  {a.demoSubtitle}
                </p>
                <div className="mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a href="/contacto" className="fn-btn-primary group w-full sm:w-auto">
                    {a.demoCta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6 sm:gap-10 pt-8" style={{ borderTop: '1px solid var(--fn-border)' }}>
                  {[
                    { icon: <Eye className="h-4 w-4" />, text: a.demoUsp1 },
                    { icon: <BrainCircuit className="h-4 w-4" />, text: a.demoUsp2 },
                    { icon: <FileText className="h-4 w-4" />, text: a.demoUsp3 },
                  ].map((usp, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: 'var(--fn-surface)', border: '1px solid var(--fn-border)', color: 'var(--fn-text-faint)' }}>
                        {usp.icon}
                      </div>
                      <p className="text-[13px] sm:text-[14px] font-medium leading-tight max-w-[200px] text-left" style={{ color: 'var(--fn-text-muted)' }}>{usp.text}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-8 text-[13px]" style={{ color: 'var(--fn-text-faint)' }}>{a.demoFootnote}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
