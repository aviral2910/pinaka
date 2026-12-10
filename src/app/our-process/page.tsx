import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import CTABanner from "@/components/CTABanner";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Our 7-Step Process",
  description:
    "Discover Pinaka Advisory LLP's structured 7-step end-to-end business funding and documentation process — from initial consultation to disbursement documentation support.",
  alternates: { canonical: "/our-process" },
};

export default function OurProcessPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Our Execution Methodology"
          title="End-to-End Advisory Process — From Consultation to Disbursement Support"
          subtitle="We don't just share scheme brochures. Pinaka Advisory LLP walks with you through every step of assessment, DPR & CMA documentation, application filing, bank coordination, and sanction formalities."
          secondaryLabel="Explore Our Services"
          secondaryHref="/services"
        />

        <Process />

        <section className="py-20 bg-[#FFFFFF] border-b border-black/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E7B3A] mb-2">
                  What Makes Our Process Different
                </p>
                <h2 className="font-black text-2xl sm:text-3xl font-bold text-[#101010] mb-5">
                  Accountability at Every Stage
                </h2>
                <ul className="space-y-3.5 text-sm sm:text-base text-neutral-700">
                  {[
                    "Clear upfront viability check before drafting any paid documentation",
                    "Custom-built DPR and CMA Data — never recycled generic templates",
                    "Structured coordination for bank credit queries and revisions",
                    "Zero sensitive KYC documents requested on public website forms",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#101010] text-white rounded-3xl p-8 border border-[#C6A15B]/30">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                  Transparent Expectations
                </p>
                <h2 className="font-black text-2xl sm:text-3xl font-bold text-white mb-4">
                  Honest Guidance Without False Guarantees
                </h2>
                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {siteConfig.disclaimer}
                </p>
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-400 mb-6">
                  <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <span>
                    Have a business plan or expansion idea? Start with Step 01 — Initial Business
                    Consultation.
                  </span>
                </div>
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] font-extrabold rounded-xl shadow-lg shadow-[#C6A15B]/20 transition-all px-6 py-3.5 text-sm">
                  Start Step 01 — Book Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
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
