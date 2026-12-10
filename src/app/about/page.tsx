import type { Metadata } from "next";
import { Award, CheckCircle2, Compass, ShieldCheck, Target } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Leadership from "@/components/Leadership";
import CTABanner from "@/components/CTABanner";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Pinaka Advisory LLP — our mission, ethical advisory philosophy, Startup India recognition, and dedicated financial & compliance practice desks.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="About Pinaka Advisory LLP"
          title="Building Businesses. Enabling Growth."
          subtitle={siteConfig.positioning}
          secondaryLabel="Explore Our Process"
          secondaryHref="/our-process"
        />

        <section className="py-20 bg-[#FFFFFF] border-b border-black/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
                Who We Are
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101010] mb-6">
                An Independent Business &amp; Financial Advisory Practice
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-5">
                Headquartered in Lucknow, Uttar Pradesh and serving entrepreneurs across India,
                Pinaka Advisory LLP was established with a clear purpose: to bring structured,
                bank-grade financial documentation and honest strategic advisory to Indian
                startups and MSMEs.
              </p>
              <p className="text-base text-neutral-600 leading-relaxed mb-6">
                Too often, business owners receive fragmented scheme information without practical
                support on financial projections, CMA Data, statutory compliance, or bank
                appraisal queries. We solve this by offering end-to-end execution support from the
                first consultation to disbursement documentation.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  { icon: Compass, title: "Honest Viability Assessment", desc: "Realistic eligibility checks before filing." },
                  { icon: ShieldCheck, title: "Zero False Promises", desc: "Clear distinction between advisory and bank sanction decisions." },
                  { icon: Target, title: "Bankable Documentation", desc: "Custom DPR, CMA, DSCR, Cash Flow & Break-even schedules." },
                  { icon: Award, title: "Startup India Recognised LLP", desc: "Operating with formal Indian LLP governance." },
                ].map((item) => (
                  <div key={item.title} className="p-5 rounded-2xl bg-[#F4F1EA]/70 border border-black/8">
                    <item.icon className="w-5 h-5 text-[#9E7B3A] mb-3" />
                    <h3 className="text-sm font-bold text-[#101010] mb-1">{item.title}</h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#101010] text-white rounded-3xl p-8 border border-[#C6A15B]/30">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Our Principles
              </p>
              <h3 className="font-display text-2xl font-bold text-white mb-6">
                How We Work With Clients
              </h3>
              <ul className="space-y-4 text-sm text-neutral-300">
                {[
                  "Listen first — understand unit economics, margins, and promoter goals",
                  "Recommend only realistic schemes and credit structures",
                  "Prepare mathematically accurate, lender-aligned DPR & CMA packs",
                  "Coordinate patiently through bank queries and compliance formalities",
                  "Protect client privacy and sensitive financial records at all times",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Leadership />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
