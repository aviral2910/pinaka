import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import { SERVICE_PILLARS } from "@/data/advisoryData";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Pinaka Advisory LLP's 6 core advisory verticals: Government Funding, Startup Funding, MSME Financial Advisory, DPR & CMA Documentation, Registration & Compliance, and Business Growth.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Our Advisory Verticals"
          title="Complete Business & Financial Advisory Services"
          subtitle="Structured consulting, bank-ready financial documentation, government funding assistance, and compliance coordination for startups, MSMEs, and growing enterprises."
          secondaryLabel="See Our 7-Step Process"
          secondaryHref="/our-process"
        />

        <section className="py-20 bg-[#F4F1EA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-28 bg-[#FFFFFF] border border-black/8 rounded-3xl p-8 lg:p-10 shadow-xs"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-2">
                      Vertical {pillar.code}
                    </span>
                    <h2 className="font-black text-2xl sm:text-3xl font-bold text-[#101010] mb-3">
                      {pillar.title}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-5">
                      {pillar.summary}
                    </p>
                    <p className="text-xs text-neutral-500 mb-6">
                      <strong className="text-[#101010]">Ideal for:</strong> {pillar.idealFor}
                    </p>
                    {!pillar.href.includes("#") && (
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center justify-center gap-2 bg-[#101010] hover:bg-[#242424] text-white font-bold rounded-xl border border-[#C6A15B]/40 transition-all px-5 py-3 text-xs uppercase tracking-wider"
                      >
                        Explore Dedicated Page
                        <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                      </Link>
                    )}
                  </div>

                  <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-[#F4F1EA]/70 border border-black/6">
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#9E7B3A] mb-4">
                        Scope Covered
                      </h3>
                      <ul className="space-y-2.5">
                        {pillar.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#101010]">
                            <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#101010] text-white border border-[#C6A15B]/25">
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-4">
                        Key Deliverables
                      </h3>
                      <ul className="space-y-2.5">
                        {pillar.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2.5 text-sm text-neutral-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] mt-2 shrink-0" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
