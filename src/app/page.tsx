import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import FundingSolutions from "@/components/FundingSolutions";
import Process from "@/components/Process";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import Leadership from "@/components/Leadership";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      {/* 1. Premium Header and Navigation */}
      <Navbar />
      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero />
        {/* 3. Trust and Credibility Indicators */}
        <TrustBar />
        {/* 4. About Pinaka Advisory */}
        <About />
        {/* 5. Our Services */}
        <Services />
        {/* 6. Funding Solutions */}
        <FundingSolutions />
        {/* 7. End-to-End Process */}
        <Process />
        {/* 8. Why Choose Pinaka Advisory */}
        <WhyChoose />
        {/* 9. Genuine Client Testimonials */}
        <Testimonials />
        {/* 10. Leadership / Team */}
        <Leadership />
        {/* 11. Frequently Asked Questions */}
        <FAQ />
        {/* 12. Strong Call-to-Action */}
        <CTABanner />
      </main>
      {/* 13. Professional Footer */}
      <Footer />
    </div>
  );
}
