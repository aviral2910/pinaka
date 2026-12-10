import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import Schemes from "@/components/Schemes";
import Process from "@/components/Process";
import WhyChoose from "@/components/WhyChoose";
import GovImpact from "@/components/GovImpact";
import Testimonials from "@/components/Testimonials";
import Leadership from "@/components/Leadership";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import EligibilityPopup from "@/components/EligibilityPopup";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F1EA] text-[#101010] selection:bg-[#C6A15B] selection:text-[#101010]">
      <EligibilityPopup />
      {/* 1. Premium Header & Navigation */}
      <Navbar />
      {/* 2. Hero Section */}
      <Hero />
      {/* 3. Trust & Credibility Indicators */}
      <TrustBar />
      {/* 4. About Pinaka Advisory */}
      <About />
      {/* 5. Our Services (All 6 Verticals A-F) */}
      <Services />
      {/* 6. Funding Solutions & Callback Card */}
      <Schemes />
      {/* 7. 7-Step End-to-End Process */}
      <Process />
      {/* 8. Why Choose Pinaka Advisory */}
      <WhyChoose />
      {/* Interactive Pan-India MSME Map (preserved from deployed site) */}
      <GovImpact />
      {/* 9. Genuine Client Testimonials */}
      <Testimonials />
      {/* 10. Leadership / Practice Desks */}
      <Leadership />
      {/* 11. Frequently Asked Questions */}
      <FAQ />
      {/* Contact Section (10-Field Form) */}
      <Contact />
      {/* 12. Strong Call-to-Action */}
      <CTABanner />
      {/* 13. Professional Footer */}
      <Footer />
    </main>
  );
}
