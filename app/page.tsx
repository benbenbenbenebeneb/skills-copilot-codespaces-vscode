import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { DemoResults } from "@/components/DemoResults";
import { ProblemCards } from "@/components/ProblemCards";
import { HowItWorks } from "@/components/HowItWorks";
import { InteractiveScan } from "@/components/InteractiveScan";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { TrustSection } from "@/components/TrustSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ScanProvider } from "@/components/ScanProvider";

export default function Home() {
  return (
    <ScanProvider>
      <div id="top">
        <a
          href="#main"
          className="af-skip-link af-btn af-btn-primary px-4 py-2 text-sm"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main">
          <Hero />
          <DemoResults />
          <ProblemCards />
          <HowItWorks />
          <InteractiveScan />
          <Features />
          <Pricing />
          <TrustSection />
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </ScanProvider>
  );
}
