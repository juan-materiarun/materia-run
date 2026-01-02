import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { DifferenceSection } from "@/components/difference-section";
import { ToolsSection } from "@/components/tools-section";
import { CaseStudySection } from "@/components/case-study-section";
import { MethodologySection } from "@/components/methodology-section";
import { WhiteLabelSection } from "@/components/white-label-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <DifferenceSection />
      <ToolsSection />
      <CaseStudySection />
      <MethodologySection />
      <WhiteLabelSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

