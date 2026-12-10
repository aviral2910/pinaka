import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHero from "./PageHero";
import CTABanner from "./CTABanner";
import { PROCESS_STEPS } from "@/data/advisoryData";
import { siteConfig } from "@/lib/siteConfig";

export interface ServiceOffering {
  title: string;
  description: string;
  highlights: string[];
}

interface ServicePageTemplateProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  overview: string;
  idealFor: string;
  offerings: ServiceOffering[];
  deliverables: string[];
  showFundingDisclaimer?: boolean;
  secondaryCta?: { label: string; href: string };
}

export default function ServicePageTemplate({
  eyebrow,
  title,
  subtitle,
  overview,
  idealFor,
  offerings,
  deliverables,
  showFundingDisclaimer = true,
  secondaryCta,
}: ServicePageTemplateProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          secondaryLabel={secondaryCta?.label}
          secondaryHref={secondaryCta?.href}
        />

        {/* Overview & Deliverables */}
        <section className="py-20 bg-[#FFFFFF] border-b border-black/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
                Advisory Scope
              </p>
              <h2 className="font-black text-3xl sm:text-4xl font-bold text-[#101010] mb-5">
                How Pinaka Advisory Supports You
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-6">
                {overview}
              </p>
              <div className="p-5 rounded-2xl bg-[#F4F1EA] border border-black/8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9E7B3A] mb-1">
                  Ideal For
                </p>
                <p className="text-sm sm:text-base text-[#101010] font-medium">{idealFor}</p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#101010] text-white rounded-3xl p-8 border border-[#C6A15B]/30">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Key Deliverables
              </p>
              <h3 className="font-black text-2xl font-bold text-white mb-6">
                What You Receive
              </h3>
              <ul className="space-y-4">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-200">
                    <CheckCircle2 className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] font-extrabold rounded-xl shadow-lg shadow-[#C6A15B]/20 transition-all w-full py-3.5 text-sm mt-8">
                Request Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Detailed Service Offerings */}
        <section className="py-20 bg-[#F4F1EA] border-b border-black/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
                Core Offerings
              </p>
              <h2 className="font-black text-3xl sm:text-4xl font-bold text-[#101010]">
                Detailed Advisory Capabilities
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {offerings.map((off) => (
                <div key={off.title} className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-7 flex flex-col justify-between">
                  <div>
                    <h3 className="font-black text-xl font-bold text-[#101010] mb-3">
                      {off.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                      {off.description}
                    </p>
                    <ul className="space-y-2 border-t border-black/8 pt-4">
                      {off.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] mt-2 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compact 7-Step Process Alignment */}
        <section className="py-20 bg-[#FFFFFF] border-b border-black/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-2">
                  Execution Workflow
                </p>
                <h2 className="font-black text-3xl font-bold text-[#101010]">
                  Our 7-Step End-to-End Support
                </h2>
              </div>
              <Link
                href="/our-process"
                className="text-xs font-bold uppercase tracking-wider text-[#101010] hover:text-[#9E7B3A] inline-flex items-center gap-1.5"
              >
                Full Process Details <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="p-5 rounded-2xl bg-[#F4F1EA]/70 border border-black/8"
                >
                  <span className="text-xs font-bold text-[#9E7B3A] tracking-[0.18em]">
                    STEP {s.step}
                  </span>
                  <h3 className="font-black text-lg font-bold text-[#101010] mt-1.5 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>

            {showFundingDisclaimer && (
              <div className="mt-10 flex items-start gap-3 p-5 rounded-2xl bg-[#F4F1EA] border border-black/10 text-xs text-neutral-600 leading-relaxed">
                <Info className="w-4 h-4 text-[#9E7B3A] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[#101010]">Important Notice:</strong>{" "}
                  {siteConfig.disclaimer}
                </p>
              </div>
            )}
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
