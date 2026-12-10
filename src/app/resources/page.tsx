import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckSquare, FileSpreadsheet, Landmark } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Resources & Guides",
  description:
    "Practical guides, DPR & CMA preparation checklists, government scheme directory, and FAQs for Indian startups and MSMEs from Pinaka Advisory LLP.",
  alternates: { canonical: "/resources" },
};

const RESOURCE_CARDS = [
  {
    icon: Landmark,
    tag: "Directory",
    title: "Government Schemes Directory",
    description:
      "Explore detailed breakdowns of PMEGP, CGTMSE, MUDRA, Stand-Up India, SISFS, CGSS, Udyam, DPIIT, and more.",
    href: "/schemes",
    cta: "Browse Schemes",
  },
  {
    icon: FileSpreadsheet,
    tag: "Documentation Guide",
    title: "DPR & CMA Financial Checklist",
    description:
      "Understand the core schedules banks examine: Projected Balance Sheet, P&L, Cash Flow, DSCR, and Break-even Analysis.",
    href: "/project-report-dpr",
    cta: "View DPR Checklist",
  },
  {
    icon: CheckSquare,
    tag: "Workflow",
    title: "7-Step Funding Execution Roadmap",
    description:
      "See how a business moves from initial requirement assessment through bank appraisal and disbursement documentation.",
    href: "/our-process",
    cta: "Read Process Guide",
  },
  {
    icon: BookOpen,
    tag: "Compliance",
    title: "Startup & MSME Readiness Basics",
    description:
      "Key registrations (LLP / Pvt Ltd, Udyam, GST, Startup India) to put in place before approaching lenders or investors.",
    href: "/registration-compliance",
    cta: "Explore Compliance",
  },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Knowledge Desk & Resources"
          title="Practical Guides & Checklists for Founders & MSMEs"
          subtitle="Structured references on government schemes, bankable DPR/CMA documentation, and statutory readiness — explained in plain business language."
          secondaryLabel="Explore Scheme Directory"
          secondaryHref="/schemes"
        />

        <section className="py-20 bg-[#F4F1EA] border-b border-black/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-7">
              {RESOURCE_CARDS.map((card) => (
                <div key={card.title} className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#101010] text-[#C6A15B] flex items-center justify-center">
                        <card.icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9E7B3A]">
                        {card.tag}
                      </span>
                    </div>
                    <h2 className="font-black text-2xl font-bold text-[#101010] mb-3">
                      {card.title}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-7">
                      {card.description}
                    </p>
                  </div>
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#101010] hover:text-[#9E7B3A] transition-colors"
                  >
                    {card.cta}
                    <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
