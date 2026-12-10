import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { GENUINE_TESTIMONIALS } from "@/data/advisoryData";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#101010] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-3">
              Client Experiences
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Trusted by Founders &amp; MSME Promoters
            </h2>
          </div>
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#DFC285] hover:text-white transition-colors shrink-0"
          >
            View Success Stories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {GENUINE_TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="bg-[#181818] border border-[#C6A15B]/20 rounded-2xl p-8 flex flex-col justify-between relative"
            >
              <Quote className="w-9 h-9 text-[#C6A15B]/25 mb-5" />
              <p className="text-base text-neutral-200 leading-relaxed mb-8">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="pt-5 border-t border-white/10">
                <h3 className="font-display text-lg font-bold text-white">{item.name}</h3>
                <p className="text-sm font-semibold text-[#C6A15B]">{item.company}</p>
                <p className="text-xs text-neutral-400 mt-1">{item.service}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
