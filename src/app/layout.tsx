import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies, headers } from "next/headers";
import "./globals.css";
import "./mockup.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { ThemeProvider } from "@/components/theme-provider";
import { CookieConsentProvider } from "@/lib/cookie-consent";
import { CookieBanner } from "@/components/sections/cookie-banner";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { LanguageProvider } from "@/lib/i18n/context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Financenova · IA para Banca Privada",
  description: "Plataforma modular de asesoramiento financiero con IA. Automatización, inteligencia y control para banca privada y gestión de patrimonios.",
  icons: {
    icon: "/favicon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const headersList = await headers();

  const stored = cookieStore.get("fn-locale")?.value;
  const country = headersList.get("x-vercel-ip-country") ?? "ES";
  const defaultLocale =
    stored === "es" || stored === "en"
      ? stored
      : country === "ES"
      ? "es"
      : "en";

  return (
    <html lang={defaultLocale}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider defaultLocale={defaultLocale as "es" | "en"}>
          <CookieConsentProvider>
            <ThemeProvider>
              {children}
            </ThemeProvider>
            <CookieBanner />
            <GoogleAnalytics />
          </CookieConsentProvider>
        </LanguageProvider>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
