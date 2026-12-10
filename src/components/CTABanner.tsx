import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function CTABanner() {
  return (
    <section className="py-20 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#101010] text-white rounded-3xl p-10 sm:p-14 lg:p-16 border border-[#C6A15B]/30 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#C6A15B]/12 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-3">
                Schedule an Advisory Call
              </p>
              <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                Ready to Structure Your Business Funding or Project Report?
              </h2>
              <p className="text-base sm:text-lg text-neutral-400 max-w-2xl leading-relaxed">
                Speak with Pinaka Advisory LLP for an honest requirement assessment, bankable DPR
                &amp; CMA documentation, and structured end-to-end execution support.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] font-extrabold rounded-xl shadow-lg shadow-[#C6A15B]/20 transition-all px-7 py-4 text-sm sm:text-base">
                Book a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-[#C6A15B]/45 text-[#DFC285] hover:bg-[#C6A15B]/10 text-sm sm:text-base font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
