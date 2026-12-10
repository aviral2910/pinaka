import { Award, Building2, FileCheck2, Landmark, ShieldCheck } from "lucide-react";

const CREDIBILITY_ITEMS = [
  {
    icon: Award,
    label: "Startup India Certificate",
    detail: "Recognised Indian LLP Advisory Practice",
  },
  {
    icon: FileCheck2,
    label: "Bankable Documentation",
    detail: "DPR, CMA Data, DSCR & Financial Projections",
  },
  {
    icon: Landmark,
    label: "Bank & Scheme Coordination",
    detail: "End-to-End Appraisal & Query Assistance",
  },
  {
    icon: Building2,
    label: "Startups & MSMEs",
    detail: "Manufacturing, Services & Growth Ventures",
  },
  {
    icon: ShieldCheck,
    label: "Transparent Advisory",
    detail: "Ethical Guidance — Zero False Guarantees",
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Trust and Credibility Indicators"
      className="bg-[#FFFFFF] border-b border-black/8 py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CREDIBILITY_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F4F1EA]/70 border border-black/6"
            >
              <div className="w-10 h-10 rounded-xl bg-[#101010] text-[#C6A15B] flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#101010] leading-snug">{item.label}</h3>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
