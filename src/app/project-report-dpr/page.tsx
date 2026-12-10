import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Project Report & DPR Preparation",
  description:
    "Bankable Detailed Project Reports (DPR), CMA Data, Financial Projections, Projected Balance Sheet, P&L, Cash Flow, DSCR, and Break-even Analysis.",
  alternates: { canonical: "/project-report-dpr" },
};

export default function ProjectReportDprPage() {
  return (
    <ServicePageTemplate
      eyebrow="Vertical D — DPR & Financial Documentation"
      title="Detailed Project Report (DPR) & Financial Documentation"
      subtitle="Bank-grade DPRs, CMA Data workbooks, and multi-year financial projections structured to meet credit appraisal norms."
      overview="A weak or generic project report is one of the most common reasons loan proposals stall at bank credit desks. Pinaka Advisory LLP prepares custom, mathematically verified Detailed Project Reports (DPR) and CMA Data packages tailored to your exact industry, capacity, cost structure, and lender format."
      idealFor="Entrepreneurs, MSMEs, and startups applying for Term Loans, Working Capital (CC/OD), CGTMSE, PMEGP, Stand-Up India, or expansion credit."
      deliverables={[
        "Custom Detailed Project Report (DPR) in bank-ready PDF & editable format",
        "Complete CMA Data (Forms I to VI) aligned with banking standards",
        "5-to-7 year Projected Balance Sheet, P&L, and Cash Flow Statement",
        "DSCR, Break-even Analysis, Ratio Analysis & bank query revision support",
      ]}
      offerings={[
        {
          title: "Detailed Project Report (DPR)",
          description:
            "Comprehensive technical and financial dossier covering promoter background, market demand, manufacturing/service process, capex, and viability.",
          highlights: [
            "Sector-specific capacity & cost breakdown",
            "Means of finance & promoter margin structure",
            "Aligned with PSU & private bank credit formats",
          ],
        },
        {
          title: "CMA Data (Credit Monitoring Arrangement)",
          description:
            "Bank-mandatory CMA workbooks detailing historical performance, operating statements, balance sheet analysis, and MPBF computation.",
          highlights: [
            "Operating statement & working capital gap",
            "Assessment of Maximum Permissible Bank Finance",
            "Fund flow & key financial ratios",
          ],
        },
        {
          title: "Projected Balance Sheet & P&L Statement",
          description:
            "Realistic multi-year revenue, operating expense, depreciation, taxation, and asset-liability schedules grounded in industry benchmarks.",
          highlights: [
            "Year-by-year revenue & EBITDA projections",
            "Fixed asset & depreciation schedules",
            "Net worth & debt-equity progression",
          ],
        },
        {
          title: "Cash Flow Statement",
          description:
            "Operating, investing, and financing cash flow forecasts proving liquidity health across every repayment year.",
          highlights: [
            "Operating cash generation tracking",
            "Interest & principal servicing visibility",
            "Working capital sensitivity checks",
          ],
        },
        {
          title: "DSCR & Break-Even Analysis",
          description:
            "Core credit appraisal ratios that banks evaluate first — Debt Service Coverage Ratio (DSCR), Break-even point, and margin of safety.",
          highlights: [
            "Average & minimum DSCR computation",
            "Fixed vs. variable cost break-even point",
            "Current ratio, TOL/TNW & sensitivity scenarios",
          ],
        },
      ]}
    />
  );
}
