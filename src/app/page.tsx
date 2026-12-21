import SmoothScroll from "@/components/landing/SmoothScroll";
import SiteHeader from "@/components/landing/SiteHeader";
import HeroSection from "@/components/landing/HeroSection";
import StatementSection from "@/components/landing/StatementSection";
import ProjectsSection from "@/components/landing/ProjectsSection";
import SolutionsSection from "@/components/landing/SolutionsSection";
import MethodSection from "@/components/landing/MethodSection";
import TeamSection from "@/components/landing/TeamSection";
import PlansSection from "@/components/landing/PlansSection";
import FaqSection from "@/components/landing/FaqSection";
import ContactSection from "@/components/landing/ContactSection";
import SiteFooter from "@/components/landing/SiteFooter";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main>
        <HeroSection />
        <StatementSection />
        <ProjectsSection />
        <SolutionsSection />
        <MethodSection />
        <TeamSection />
        <PlansSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
