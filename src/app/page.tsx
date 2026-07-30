import SiteHeader from "@/components/landing/SiteHeader";
import HeroSection from "@/components/landing/HeroSection";
import StatsStrip from "@/components/landing/StatsStrip";
import SolutionsSection from "@/components/landing/SolutionsSection";
import MethodSection from "@/components/landing/MethodSection";
import CasesSection from "@/components/landing/CasesSection";
import TechMarquee from "@/components/landing/TechMarquee";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import PlansSection from "@/components/landing/PlansSection";
import FaqSection from "@/components/landing/FaqSection";
import DiagnosticSection from "@/components/landing/DiagnosticSection";
import SiteFooter from "@/components/landing/SiteFooter";
import RevealOnView from "@/components/landing/RevealOnView";

export default function Home() {
  return (
    <div className="relative w-full overflow-x-clip bg-[radial-gradient(120%_70%_at_50%_-10%,#12181a_0%,#08090a_55%,#08090a_100%)]">
      <div className="pointer-events-none absolute top-[-260px] left-1/2 -ml-[450px] size-[900px] animate-[pulseGlow_9s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(201,242,77,.16),rgba(201,242,77,0)_62%)] blur-[20px]" />

      <SiteHeader />
      <HeroSection />
      <StatsStrip />
      <SolutionsSection />
      <MethodSection />
      <CasesSection />
      <TechMarquee />
      <TestimonialsSection />
      <PlansSection />
      <FaqSection />
      <DiagnosticSection />
      <SiteFooter />

      <RevealOnView />
    </div>
  );
}
