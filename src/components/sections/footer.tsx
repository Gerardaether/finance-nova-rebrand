"use client";

import React from 'react';
import Image from 'next/image';
import { Shield, Lock, Check, ArrowRight } from 'lucide-react';
import { ManageCookiesButton } from './manage-cookies-button';
import { useLanguage } from '@/lib/i18n/context';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();
  const f = t.footer;

  return (
    <footer
      className="pt-20 pb-10"
      style={{
        background: 'var(--fn-footer-bg)',
        borderTop: '1px solid var(--fn-footer-border)',
        color: '#ffffff',
      }}
    >
      <div className="container mx-auto px-8 max-w-[1280px]">

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">

          {/* Brand column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="mb-5">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/55293ba2-29ba-492c-9528-c8302156d53f-financenova-ai/assets/svgs/logo-white-1.svg"
                alt="Financenova"
                width={180}
                height={32}
                className="h-8 w-auto"
              />
            </div>
            <p className="text-[13px] leading-relaxed mb-7 max-w-xs text-white/45">
              {f.tagline}
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: <Shield className="w-3 h-3 text-[#D4AF37]" />, label: f.badge1 },
                { icon: <Check className="w-3 h-3 text-[#D4AF37]" />, label: f.badge2 },
                { icon: <Lock className="w-3 h-3 text-[#D4AF37]" />, label: f.badge3 },
              ].map((badge, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] font-medium bg-white/5 border border-white/10 text-white/55"
                >
                  {badge.icon} {badge.label}
                </span>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">

            {/* Overview */}
            <div className="flex flex-col space-y-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest mb-1 text-white/30">
                {f.colOverview}
              </h4>
              <ul className="space-y-3">
                {[
                  { label: f.linkHome, href: '/#inicio' },
                  { label: f.linkImpact, href: '/#impacto' },
                  { label: f.linkMetrics, href: '/#base-plataforma' },
                  { label: f.linkBenefits, href: '/#que-conseguimos' },
                  { label: f.linkRoi, href: '/#roi' },
                  { label: f.linkLicenses, href: '/#licencias' },
                ].map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="text-[13px] text-white/50 hover:text-white/90 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform */}
            <div className="flex flex-col space-y-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest mb-1 text-white/30">
                {f.colPlatform}
              </h4>
              <ul className="space-y-3">
                {[
                  { label: f.linkViewPlatform, href: '/plataforma' },
                  { label: f.linkInfrastructure, href: '/plataforma#infraestructura' },
                  { label: f.linkSolution, href: '/plataforma#solucion' },
                  { label: f.linkModules, href: '/plataforma#modulos' },
                  { label: f.linkSecurity, href: '/plataforma#seguridad' },
                  { label: f.linkWorkflow, href: '/plataforma#flujo' },
                ].map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="text-[13px] text-white/50 hover:text-white/90 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Agentnova */}
            <div className="flex flex-col space-y-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest mb-1 text-white/30">
                {f.colAgentnova}
              </h4>
              <ul className="space-y-3">
                {[
                  { label: f.linkViewAgentnova, href: '/agentnova' },
                  { label: f.linkCapabilities, href: '/agentnova#agentnova-bento' },
                  { label: f.linkBeforeAfter, href: '/agentnova#agentnova-before-after' },
                  { label: f.linkDataDecision, href: '/agentnova#agentnova-agentes' },
                ].map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="text-[13px] text-white/50 hover:text-white/90 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="flex flex-col space-y-4 col-span-2 md:col-span-1">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest mb-1 text-white/30">
                {f.colContact}
              </h4>
              <ul className="space-y-3">
                {[
                  { label: f.linkRequestMeeting, href: '/contacto' },
                  { label: 'info@financenova.ai', href: 'mailto:info@financenova.ai' },
                ].map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="text-[13px] text-white/50 hover:text-white/90 transition-colors break-words">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-2">
                <a
                  href="/contacto"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#D4AF37] hover:text-[#F5D76E] transition-colors group"
                >
                  {f.linkRequestDemo}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-7 flex flex-col md:flex-row justify-between items-center gap-5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="text-[11px] text-white/30">
            © {currentYear} Financenova · {f.copyright}
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-[11px] text-white/30">
            {[
              { label: f.linkPrivacy, href: '/privacidad' },
              { label: f.linkTerms, href: '/terminos' },
              { label: f.linkLegal, href: '/aviso-legal' },
              { label: f.linkCookies, href: '/politica-cookies' },
            ].map((item, i) => (
              <a key={i} href={item.href} className="hover:text-white/60 transition-colors">
                {item.label}
              </a>
            ))}
            <ManageCookiesButton />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
