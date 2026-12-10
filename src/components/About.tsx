import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, FileSpreadsheet, Handshake } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F4F1EA] border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
              About Pinaka Advisory LLP
            </p>
            <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101010] leading-tight mb-6">
              Structured Financial &amp; Business Advisory Built on Clarity
            </h2>
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-5">
              Pinaka Advisory LLP is a dedicated business and financial advisory firm serving
              startups, MSMEs, and entrepreneurs across India. We bridge the gap between ambitious
              business plans and bank-ready execution.
            </p>
            <p className="text-base text-neutral-600 leading-relaxed mb-8">
              Many promising businesses struggle with funding not because their idea lacks merit,
              but because of fragmented documentation, misaligned scheme selection, or incomplete
              financial projections. Our team brings institutional discipline to every DPR, CMA
              workbook, compliance filing, and bank interaction.
            </p>

            <div className="space-y-3 mb-8">
              {[
                "Honest eligibility evaluation before you commit time or capital",
                "Bank-standard DPR, CMA Data, DSCR, Cash Flow & Break-even modelling",
                "Dedicated coordination from initial consultation through disbursement paperwork",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-medium text-[#101010]">{point}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#101010] hover:text-[#9E7B3A] transition-colors group"
            >
              Learn More About Our Practice
              <ArrowRight className="w-4 h-4 text-[#C6A15B] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Structured Pillars Grid */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-7">
              <div className="w-11 h-11 rounded-xl bg-[#101010] text-[#C6A15B] flex items-center justify-center mb-5">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-black text-xl font-bold text-[#101010] mb-2">
                Strategic Positioning
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Aligning your entity structure, capital requirement, and scheme eligibility with
                realistic lender expectations.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-7">
              <div className="w-11 h-11 rounded-xl bg-[#101010] text-[#C6A15B] flex items-center justify-center mb-5">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="font-black text-xl font-bold text-[#101010] mb-2">
                Financial Precision
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Every Detailed Project Report and CMA Data sheet is built to withstand bank credit
                appraisal scrutiny.
              </p>
            </div>

            <div className="sm:col-span-2 bg-[#101010] text-white rounded-2xl p-8 border border-[#C6A15B]/30">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#C6A15B]/15 border border-[#C6A15B]/35 text-[#C6A15B] flex items-center justify-center shrink-0">
                  <Handshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-1">
                    Our Core Commitment
                  </p>
                  <h3 className="font-black text-2xl font-bold text-white mb-2">
                    Complete Advisory — Not Just Scheme Information
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    We stand beside founders and MSME owners through documentation, submission,
                    bank queries, and sanction formalities — with complete transparency and zero
                    unrealistic promises.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
