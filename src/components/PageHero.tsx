import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  ctaLabel = "Book a Consultation",
  ctaHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: PageHeroProps) {
  return (
    <section className="bg-[#101010] text-white py-20 lg:py-24 border-b border-[#C6A15B]/20 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-28 right-0 w-[440px] h-[440px] rounded-full bg-[#C6A15B]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C6A15B] mb-4">
            {eyebrow}
          </p>
          <h1 className="font-black text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-8">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href={ctaHref} className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] font-extrabold rounded-xl shadow-lg shadow-[#C6A15B]/20 transition-all px-6 py-3.5 text-sm">
              {ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#C6A15B]/45 text-white hover:bg-[#C6A15B]/10 text-sm font-semibold transition-colors"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
