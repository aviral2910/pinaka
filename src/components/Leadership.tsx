import Link from "next/link";
import { ArrowRight, Briefcase, FileSpreadsheet, Landmark } from "lucide-react";

const PRACTICE_LEADS = [
  {
    role: "Managing & Advisory Leadership",
    desk: "Strategy, Government Schemes & Bank Coordination",
    icon: Landmark,
    bio: "Leads client eligibility assessments, scheme selection, bank credit coordination, and promoter advisory across MSME and startup mandates.",
  },
  {
    role: "Financial Documentation Practice",
    desk: "DPR, CMA Data, Valuation & Financial Projections",
    icon: FileSpreadsheet,
    bio: "Specializes in preparing bankable Detailed Project Reports, CMA Data, Projected Balance Sheets, DSCR, and Break-even models.",
  },
  {
    role: "Corporate & Compliance Practice",
    desk: "LLP / Pvt Ltd, Udyam, GST, Startup India & ROC",
    icon: Briefcase,
    bio: "Oversees entity incorporation, statutory registrations, Startup India recognition documentation, and ongoing ROC coordination.",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 bg-[#F4F1EA] border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
              Leadership &amp; Practice Desks
            </p>
            <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101010] leading-tight">
              Experienced Advisory Desks Dedicated to Your Mandate
            </h2>
          </div>
          <Link
            href="/about#leadership"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#101010] hover:text-[#9E7B3A] transition-colors shrink-0"
          >
            Meet Our Practice
            <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {PRACTICE_LEADS.map((lead) => (
            <div key={lead.role} className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-8">
              <div className="w-12 h-12 rounded-2xl bg-[#101010] text-[#C6A15B] flex items-center justify-center mb-6">
                <lead.icon className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9E7B3A] mb-2">
                {lead.desk}
              </p>
              <h3 className="font-black text-2xl font-bold text-[#101010] mb-3">{lead.role}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{lead.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
