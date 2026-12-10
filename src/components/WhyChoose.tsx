import { Briefcase, FileCheck2, Landmark, Lock, Scale, Users } from "lucide-react";

const REASONS = [
  {
    icon: FileCheck2,
    title: "Bank-Standard Financial Documentation",
    description:
      "Every DPR, CMA Data workbook, DSCR schedule, and Cash Flow projection is prepared to meet real public and private bank credit appraisal requirements.",
  },
  {
    icon: Landmark,
    title: "Scheme & Bank Alignment",
    description:
      "Instead of generic suggestions, we shortlist the right scheme and lender structure suited to your sector, ticket size, and business stage.",
  },
  {
    icon: Briefcase,
    title: "End-to-End Execution Support",
    description:
      "From entity registration and Udyam/GST compliance to bank query coordination and post-sanction formalities, you have one dedicated advisory partner.",
  },
  {
    icon: Scale,
    title: "Ethical & Transparent Guidance",
    description:
      "No false promises or guaranteed-approval claims. We share honest viability feedback, clear fee structures, and realistic timelines upfront.",
  },
  {
    icon: Users,
    title: "Dedicated Promoter Support",
    description:
      "Direct access to our advisory desk during credit discussions, technical clarifications, and financial review meetings.",
  },
  {
    icon: Lock,
    title: "Strict Client Confidentiality",
    description:
      "Business plans, financial statements, and promoter records are handled with strict confidentiality and never collected via unsecured public forms.",
  },
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-24 bg-[#FFFFFF] border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
            Why Choose Pinaka Advisory
          </p>
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101010] leading-tight mb-4">
            Institutional Discipline for Growing Indian Businesses
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Built for founders and MSME promoters who value accuracy, accountability, and structured
            financial guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {REASONS.map((item) => (
            <div key={item.title} className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-8">
              <div className="w-11 h-11 rounded-xl bg-[#F4F1EA] border border-[#C6A15B]/35 text-[#101010] flex items-center justify-center mb-5">
                <item.icon className="w-5 h-5 text-[#9E7B3A]" />
              </div>
              <h3 className="font-black text-xl font-bold text-[#101010] mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
