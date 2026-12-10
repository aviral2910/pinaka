import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Handshake,
  PhoneCall,
  SearchCheck,
} from "lucide-react";
import { PROCESS_STEPS } from "@/data/advisoryData";

const STEP_ICONS = [
  PhoneCall,
  SearchCheck,
  Building2,
  FileSpreadsheet,
  FileText,
  Handshake,
  ClipboardCheck,
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-[#F4F1EA] border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
              Our 7-Step End-to-End Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101010] leading-tight mb-4">
              Not Just Scheme Information — Complete Execution &amp; Documentation Support
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              We guide founders and MSMEs across every milestone — from initial viability
              assessment and DPR preparation to bank coordination and disbursement formalities.
            </p>
          </div>
          <Link
            href="/our-process"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#101010] hover:text-[#9E7B3A] transition-colors shrink-0"
          >
            Detailed Process Guide
            <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
          </Link>
        </div>

        <div className="relative">
          {/* Desktop timeline connector */}
          <div
            className="hidden lg:block absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-[#C6A15B] via-[#C6A15B]/50 to-[#C6A15B]"
            aria-hidden="true"
          />

          <div className="space-y-5">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || ClipboardCheck;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col sm:flex-row items-start gap-5 sm:gap-7 bg-[#FFFFFF] border border-black/8 hover:border-[#C6A15B]/60 rounded-2xl p-6 sm:p-7 transition-all shadow-xs"
                >
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-[#101010] text-[#C6A15B] border border-[#C6A15B]/40 flex items-center justify-center relative z-10">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="sm:hidden text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A]">
                      Step {item.step}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="hidden sm:flex items-center gap-3 mb-1.5">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A]">
                        Step {item.step}
                      </span>
                      <span className="h-px w-8 bg-[#C6A15B]/50" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101010] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
