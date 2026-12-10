import type { Metadata } from "next";
import { Quote, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import { GENUINE_TESTIMONIALS } from "@/data/advisoryData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Success Stories & Client Testimonials",
  description:
    "Read genuine client testimonials from startups and MSME promoters supported by Pinaka Advisory LLP across Startup India recognition, MUDRA loans, and compliance.",
  alternates: { canonical: "/success-stories" },
};

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Client Success Stories"
          title="Genuine Experiences From Founders & Business Owners"
          subtitle="Real feedback from startups and MSME promoters we have supported across registration, funding documentation, and ongoing statutory compliance."
        />

        <section className="py-20 bg-[#F4F1EA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-7 mb-14">
              {GENUINE_TESTIMONIALS.map((item) => (
                <article
                  key={item.name}
                  className="bg-[#FFFFFF] border border-black/10 rounded-3xl p-8 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <Quote className="w-9 h-9 text-[#C6A15B] mb-5" />
                    <p className="text-base text-neutral-800 leading-relaxed mb-8">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-5 border-t border-black/8">
                    <h2 className="font-display text-xl font-bold text-[#101010]">{item.name}</h2>
                    <p className="text-sm font-semibold text-[#9E7B3A]">{item.company}</p>
                    <p className="text-xs text-neutral-500 mt-1">Service: {item.service}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-[#101010] text-white rounded-2xl p-6 sm:p-8 border border-[#C6A15B]/25 flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#C6A15B] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                <strong className="text-white">Commitment to Authenticity:</strong> We publish only
                genuine client feedback. Outcomes vary based on each business&apos;s financial
                profile, documentation, and the independent appraisal of banks and authorities.{" "}
                {siteConfig.disclaimer}
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
