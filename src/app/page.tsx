import Navbar from "@/components/sections/navbar";
import HeroSection from "@/components/sections/hero";
import BenefitsSection from "@/components/sections/benefits";
import ImpactSection from "@/components/sections/impact";
import MetricsSection from "@/components/sections/metrics";
import CalculatorSection from "@/components/sections/calculator";
import PricingSection from "@/components/sections/pricing";
import FooterCTA from "@/components/sections/footer-cta";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div
      className="flex min-h-screen flex-col font-sans"
      style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}
    >
      <Navbar />

      <main data-home-scroll className="lg:snap-y lg:snap-mandatory">
          <HeroSection />
            
          <ImpactSection />
        <MetricsSection />
        <BenefitsSection />
        <CalculatorSection />
        <PricingSection />
          <FooterCTA />
      </main>

      <Footer />
    </div>
  );
}
