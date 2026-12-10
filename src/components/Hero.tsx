import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, FileSpreadsheet, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-24 lg:pb-32 bg-[#F4F1EA] text-[#101010]">
      {/* Subtle metallic gold ambient washes */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-[520px] h-[520px] bg-[#C6A15B]/12 rounded-full blur-[120px]" />
        <div className="absolute top-40 -left-20 w-[420px] h-[420px] bg-[#101010]/6 rounded-full blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#101010]/8 border border-[#101010]/15 text-[#101010] text-xs font-bold uppercase tracking-wider mb-6 shadow-xs">
              <Sparkles className="h-4 w-4 text-[#C6A15B]" />
              PINAKA ADVISORY LLP
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#101010] leading-[1.12] mb-5">
              Building Businesses.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9E7B3A] via-[#C6A15B] to-[#B08B45]">
                Enabling Growth.
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-bold text-[#101010] mb-3 max-w-xl leading-snug">
              Your Complete Partner in Business Growth, Funding &amp; Financial Advisory.
            </p>

            <p className="text-base sm:text-lg text-neutral-600 mb-8 max-w-xl leading-relaxed font-medium">
              We empower startups, MSMEs and entrepreneurs with strategic business consulting,
              government funding assistance, financial documentation, project report preparation
              and end-to-end advisory support.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="/services"
                className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-[#101010] to-[#242424] hover:from-[#242424] hover:to-[#101010] text-white px-8 py-4 rounded-xl text-base sm:text-lg font-bold transition-all shadow-lg shadow-black/20 border border-[#C6A15B]/40"
              >
                Explore Our Services
                <ArrowRight className="h-5 w-5 text-[#C6A15B]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex justify-center items-center gap-2 bg-white hover:bg-[#101010]/5 text-[#101010] border border-[#101010]/20 hover:border-[#C6A15B] px-8 py-4 rounded-xl text-base sm:text-lg font-bold transition-all shadow-xs"
              >
                Book a Consultation
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#101010]/10">
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-700">
                <Shield className="h-5 w-5 text-[#C6A15B]" /> Startup India Recognised
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-700">
                <FileSpreadsheet className="h-5 w-5 text-[#C6A15B]" /> Bankable DPR &amp; CMA
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-700">
                <TrendingUp className="h-5 w-5 text-[#C6A15B]" /> Pan-India Advisory
              </div>
            </div>
          </div>

          {/* Original bold Hero Photo Card restyled in Matte Black & Metallic Gold */}
          <div className="relative lg:h-[600px] flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-square rounded-[2rem] overflow-hidden shadow-2xl border border-[#C6A15B]/30">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#101010]/80 via-[#101010]/20 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
                alt="Pinaka Advisory Consultation"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-[#C6A15B]/40 z-20">
                <div className="flex items-center gap-4">
                  <div className="bg-[#101010] p-4 rounded-xl shadow-md border border-[#C6A15B]/30">
                    <TrendingUp className="h-8 w-8 text-[#C6A15B]" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-[#101010]">
                      End-to-End Advisory
                    </div>
                    <div className="text-xs text-[#9E7B3A] font-bold uppercase tracking-wider mt-0.5">
                      DPR • CMA • Schemes • Bank Coordination
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
