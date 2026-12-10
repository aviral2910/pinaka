import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSpreadsheet, Landmark, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#101010] text-white pt-16 pb-20 lg:pt-24 lg:pb-28">
      {/* Subtle architectural gold glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#C6A15B]/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#C6A15B]/6 blur-[120px]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C6A15B]/12 border border-[#C6A15B]/30 text-[#DFC285] text-xs font-semibold uppercase tracking-[0.18em] mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
              {siteConfig.name}
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-5">
              Building Businesses.{" "}
              <span className="gold-gradient-text">Enabling Growth.</span>
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-[#F4F1EA] mb-4 max-w-2xl leading-snug">
              Your Complete Partner in Business Growth, Funding &amp; Financial Advisory.
            </p>

            <p className="text-base sm:text-lg text-neutral-400 mb-9 max-w-2xl leading-relaxed">
              We empower startups, MSMEs and entrepreneurs with strategic business consulting,
              government funding assistance, financial documentation, project report preparation
              and end-to-end advisory support.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="/services"
                className="btn-gold px-7 py-4 text-sm sm:text-base"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-[#C6A15B]/45 text-white hover:bg-[#C6A15B]/10 hover:border-[#C6A15B] text-sm sm:text-base font-semibold transition-all"
              >
                Book a Consultation
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-6 border-t border-white/10 text-xs sm:text-sm text-neutral-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C6A15B]" />
                End-to-End Advisory &amp; Documentation
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C6A15B]" />
                Bankable DPR &amp; CMA Preparation
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C6A15B]" />
                Pan-India Startup &amp; MSME Support
              </span>
            </div>
          </div>

          {/* Right Executive Advisory Summary Panel */}
          <div className="lg:col-span-5">
            <div className="bg-[#161616] border border-[#C6A15B]/25 rounded-3xl p-7 sm:p-9 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C6A15B] via-[#DFC285] to-[#C6A15B]" />

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Structured Advisory Mandate
              </p>
              <h2 className="font-display text-2xl font-bold text-white mb-6">
                From Assessment to Disbursement Support
              </h2>

              <div className="space-y-4">
                {[
                  {
                    icon: Landmark,
                    title: "Government & MSME Funding",
                    desc: "CGTMSE, PMEGP, MUDRA, Stand-Up India, term loans & working capital.",
                  },
                  {
                    icon: FileSpreadsheet,
                    title: "DPR & Financial Documentation",
                    desc: "Bankable Project Reports, CMA Data, DSCR, Cash Flow & Break-even.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Startup, Registration & Compliance",
                    desc: "LLP / Pvt Ltd, Udyam, GST, Startup India recognition & ROC filings.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/8"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#C6A15B]/15 border border-[#C6A15B]/30 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#C6A15B]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs text-neutral-400">
                  Direct Advisory Desk
                </span>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] hover:text-[#DFC285] transition-colors"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
