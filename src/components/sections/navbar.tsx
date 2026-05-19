"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { name: t.nav.platform, href: "/plataforma" },
    { name: t.nav.agentnova, href: "/agentnova" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        height: "68px",
        background: scrolled ? "var(--fn-nav-bg)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--fn-nav-border)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.15)" : "none",
      }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(77, 141, 205, 0.55) 16%, rgba(77, 141, 205, 0.85) 50%, rgba(77, 141, 205, 0.55) 84%, transparent 100%)",
          }}
        />

        <div className="container h-full mx-auto px-6 lg:px-8 max-w-[1280px]">

        <div className="flex items-center justify-between h-full">
            <Link className="flex items-center shrink-0 group" href="/">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/55293ba2-29ba-492c-9528-c8302156d53f-financenova-ai/assets/svgs/logo-white-1.svg"
                alt="Financenova"
                width={160}
                height={24}
                className="h-6 w-auto opacity-85 transition-all duration-200 group-hover:opacity-100"
                style={{ filter: "brightness(0) saturate(100%)" }}
              />
            </Link>

          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-[13px] font-semibold tracking-wide rounded-md transition-all duration-200"
                style={{
                  color: isActive(link.href) ? "var(--fn-gold)" : "var(--fn-text-muted)",
                  background: isActive(link.href) ? "var(--fn-gold-bg)" : "transparent",
                  border: isActive(link.href)
                    ? "1px solid var(--fn-gold-border-strong)"
                    : "1px solid transparent",
                }}
              >
                <span className="relative">{link.name}</span>
              </Link>
            ))}
          </div>

            <div className="hidden lg:flex items-center gap-3">
              {/* Language switcher */}
              <div
                className="flex items-center rounded-md overflow-hidden text-[12px] font-semibold"
                style={{ border: "1px solid var(--fn-border-strong)" }}
              >
                <button
                  onClick={() => setLocale("es")}
                  className="px-3 py-1.5 transition-colors"
                  style={{
                    color: locale === "es" ? "var(--fn-gold)" : "var(--fn-text-faint)",
                    background: locale === "es" ? "var(--fn-gold-bg)" : "transparent",
                  }}
                >
                  ES
                </button>
                <div style={{ width: "1px", background: "var(--fn-border-strong)", height: "100%" }} />
                <button
                  onClick={() => setLocale("en")}
                  className="px-3 py-1.5 transition-colors"
                  style={{
                    color: locale === "en" ? "var(--fn-gold)" : "var(--fn-text-faint)",
                    background: locale === "en" ? "var(--fn-gold-bg)" : "transparent",
                  }}
                >
                  EN
                </button>
              </div>

              <Link
              href="/contacto"
              className="fn-btn-primary text-[13px] px-5 py-2"
              style={{ borderRadius: "6px" }}
            >
              {t.nav.requestMeeting}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            {/* Mobile language switcher */}
            <div
              className="flex items-center rounded-md overflow-hidden text-[12px] font-semibold"
              style={{ border: "1px solid var(--fn-border-strong)" }}
            >
              <button
                onClick={() => setLocale("es")}
                className="px-2.5 py-1 transition-colors"
                style={{
                  color: locale === "es" ? "var(--fn-gold)" : "var(--fn-text-faint)",
                  background: locale === "es" ? "var(--fn-gold-bg)" : "transparent",
                }}
              >
                ES
              </button>
              <div style={{ width: "1px", background: "var(--fn-border-strong)" }} />
              <button
                onClick={() => setLocale("en")}
                className="px-2.5 py-1 transition-colors"
                style={{
                  color: locale === "en" ? "var(--fn-gold)" : "var(--fn-text-faint)",
                  background: locale === "en" ? "var(--fn-gold-bg)" : "transparent",
                }}
              >
                EN
              </button>
            </div>
            <button
              className="p-2 transition-colors"
              style={{ color: "var(--fn-text-muted)" }}
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className="fixed inset-0 top-[68px] z-40 transition-all duration-300 lg:hidden"
        style={{
          background: "var(--fn-nav-bg)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: "1px solid var(--fn-nav-border)",
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? "translateY(0)" : "translateY(-8px)",
          pointerEvents: isOpen ? "auto" : "none",
        }}
      >
        <div className="flex flex-col p-8 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center justify-between rounded-lg px-3 py-4 text-[15px] font-semibold transition-colors"
              style={{
                color: isActive(link.href) ? "var(--fn-gold)" : "var(--fn-text)",
                background: isActive(link.href) ? "var(--fn-gold-bg)" : "transparent",
                border: isActive(link.href)
                  ? "1px solid var(--fn-gold-border-strong)"
                  : "1px solid var(--fn-border)",
              }}
              onClick={() => setIsOpen(false)}
            >
              <span className="inline-flex items-center gap-2">
                {link.name}
              </span>
              <ArrowRight className="w-4 h-4 opacity-50" />
            </Link>
          ))}
            <div className="pt-4">
            <Link
              href="/contacto"
              className="fn-btn-primary w-full justify-center"
              onClick={() => setIsOpen(false)}
            >
              {t.nav.requestMeeting}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
