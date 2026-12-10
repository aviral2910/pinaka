import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "MSME Financial Advisory",
  description:
    "Business Loans, Term Loans, Working Capital (CC/OD), Business Expansion Planning, and Financial Feasibility advisory for Indian MSMEs.",
  alternates: { canonical: "/msme-advisory" },
};

export default function MsmeAdvisoryPage() {
  return (
    <ServicePageTemplate
      eyebrow="Vertical C — MSME Financial Advisory"
      title="MSME Financial Advisory & Credit Structuring"
      subtitle="Structuring bank-ready term loans, working capital limits, and expansion plans built on solid financial feasibility."
      overview="Growing MSMEs need capital structured around real cash-conversion cycles — not ad-hoc borrowing. Pinaka Advisory LLP helps manufacturing, trading, and service enterprises size their term loan and working capital limits accurately, prepare bankable CMA and DPR packs, and coordinate cleanly with lending institutions."
      idealFor="Operating MSMEs expanding plant & machinery, scaling inventory, upgrading facilities, or seeking structured working capital."
      deliverables={[
        "Capital & working capital requirement sizing",
        "Complete CMA Data, Projected Balance Sheet, P&L & Cash Flow",
        "Lender & scheme suitability shortlisting",
        "Bank appraisal query resolution & disbursement paperwork support",
      ]}
      offerings={[
        {
          title: "Business Loans",
          description:
            "Structured business credit advisory aligned with your turnover, GST returns, banking track record, and repayment capacity.",
          highlights: [
            "Financial profile & DSCR review",
            "Lender shortlisting across banks & NBFCs",
            "Complete application & credit dossier pack",
          ],
        },
        {
          title: "Term Loans",
          description:
            "Long-term capital financing advisory for machinery acquisition, factory setup, commercial infrastructure, and capacity expansion.",
          highlights: [
            "Capex schedule & margin money planning",
            "Moratorium & repayment schedule modelling",
            "Detailed Project Report (DPR) for bank appraisal",
          ],
        },
        {
          title: "Working Capital (CC / OD)",
          description:
            "Cash Credit and Overdraft limit structuring based on inventory days, receivable cycles, and MPBF / Nayak Committee norms.",
          highlights: [
            "CMA Data & MPBF computation",
            "Drawing power & cash-cycle analysis",
            "Enhancement & renewal documentation support",
          ],
        },
        {
          title: "Business Expansion Planning",
          description:
            "Financial roadmaps for adding product lines, opening new locations, or scaling manufacturing throughput.",
          highlights: [
            "Unit-level ROI & payback period analysis",
            "Sensitivity & downside stress testing",
            "Phased capital deployment schedule",
          ],
        },
        {
          title: "Financial Feasibility",
          description:
            "Objective pre-investment feasibility assessment so promoters invest with clear visibility on break-even and cash flows.",
          highlights: [
            "Cost-volume-profit & Break-even Analysis",
            "IRR, NPV & DSCR viability metrics",
            "Honest risk & sensitivity evaluation",
          ],
        },
      ]}
    />
  );
}
