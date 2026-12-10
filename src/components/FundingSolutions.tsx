import Link from "next/link";
import { ArrowRight, Building2, Info, Landmark, Rocket } from "lucide-react";

const FUNDING_TRACKS = [
  {
    icon: Landmark,
    badge: "Government Backed",
    title: "Government Funding & Subsidies",
    href: "/government-funding",
    points: [
      "CGTMSE Credit Guarantee Assistance",
      "PMEGP Subsidy & Project Structuring",
      "MUDRA (Shishu, Kishor & Tarun)",
      "Stand-Up India & Applicable State Schemes",
    ],
  },
  {
    icon: Rocket,
    badge: "Venture & Seed",
    title: "Startup Funding & Investment",
    href: "/startup-funding",
    points: [
      "Startup Seed Support & Grant Readiness",
      "Equity Elevator & Funding Strategy",
      "Investor Pitch Deck & Valuation Support",
      "DPIIT Recognition & Financial Modelling",
    ],
  },
  {
    icon: Building2,
    badge: "Growth & Expansion",
    title: "MSME Credit & Expansion Loans",
    href: "/msme-advisory",
    points: [
      "Term Loans for Machinery & Capex",
      "Working Capital (CC / OD Limits)",
      "Business Expansion & Feasibility Studies",
      "DPR & CMA Data Aligned to Bank Norms",
    ],
  },
];

export default function FundingSolutions() {
  return (
    <section id="funding-solutions" className="py-24 bg-[#101010] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-3">
              Funding Solutions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Tailored Capital Pathways for Every Business Stage
            </h2>
          </div>
          <Link
            href="/schemes"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#DFC285] hover:text-white transition-colors shrink-0"
          >
            Browse Scheme Directory
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-7 mb-10">
          {FUNDING_TRACKS.map((track) => (
            <div
              key={track.title}
              className="bg-[#181818] border border-[#C6A15B]/20 hover:border-[#C6A15B]/55 rounded-2xl p-8 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#C6A15B]/15 border border-[#C6A15B]/30 text-[#C6A15B] flex items-center justify-center">
                    <track.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#DFC285] px-3 py-1 rounded-full bg-[#C6A15B]/10 border border-[#C6A15B]/25">
                    {track.badge}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-5">{track.title}</h3>

                <ul className="space-y-3 mb-8">
                  {track.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-neutral-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={track.href}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#C6A15B] hover:text-[#DFC285] transition-colors"
              >
                Explore Funding Advisory
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Transparent Bank Approval Notice */}
        <div className="flex items-start gap-3 p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs text-neutral-400 leading-relaxed">
          <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
          <p>
            <strong className="text-neutral-200">Important Note:</strong> Pinaka Advisory LLP
            provides professional advisory, DPR &amp; CMA preparation, and bank coordination
            support. Final loan approval, sanctioned amount, interest rate, subsidy eligibility,
            and disbursement decisions rest exclusively with the concerned bank, financial
            institution, or government body.
          </p>
        </div>
      </div>
    </section>
  );
}
