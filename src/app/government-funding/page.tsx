import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Government Funding & Subsidy Advisory",
  description:
    "End-to-end advisory and financial documentation for CGTMSE, PMEGP, MUDRA, Stand-Up India, and applicable central & state government MSME schemes.",
  alternates: { canonical: "/government-funding" },
};

export default function GovernmentFundingPage() {
  return (
    <ServicePageTemplate
      eyebrow="Vertical A — Government Funding & Subsidies"
      title="Government Funding & Subsidy Advisory"
      subtitle="Structured eligibility assessment, bankable DPR preparation, portal filing assistance, and bank coordination for central and state MSME funding schemes."
      overview="Navigating government-backed credit and subsidy programs requires accurate scheme selection, bank-compliant financial projections, and persistent follow-up during credit appraisal. Pinaka Advisory LLP supports founders and MSME units across the complete documentation and bank coordination lifecycle."
      idealFor="New manufacturing & service units, micro & small enterprises seeking collateral-free credit guarantee coverage, and expanding MSMEs."
      secondaryCta={{ label: "Browse Scheme Directory", href: "/schemes" }}
      deliverables={[
        "Scheme eligibility & capital subsidy suitability check",
        "Bank-compliant Detailed Project Report (DPR) & CMA Data",
        "Portal registration & application dossier preparation",
        "Bank credit query assistance & post-sanction documentation support",
      ]}
      offerings={[
        {
          title: "CGTMSE-Related Assistance",
          description:
            "Credit Guarantee Fund Trust for Micro and Small Enterprises support for eligible collateral-free term loans and working capital facilities.",
          highlights: [
            "Eligibility & sector viability review",
            "Bankable DPR, CMA & DSCR structuring",
            "Public & private member bank coordination support",
          ],
        },
        {
          title: "PMEGP Subsidy Advisory",
          description:
            "Prime Minister's Employment Generation Programme guidance for new manufacturing and service enterprises seeking margin money subsidy.",
          highlights: [
            "Project cost & subsidy margin structuring",
            "KVIC / KVIB / DIC portal documentation pack",
            "Bank appraisal & EDP readiness guidance",
          ],
        },
        {
          title: "MUDRA Loan Advisory",
          description:
            "Pradhan Mantri MUDRA Yojana documentation support across Shishu, Kishor, and Tarun categories for non-farm micro enterprises.",
          highlights: [
            "Category & loan ticket sizing",
            "Cash flow & repayment capacity projections",
            "Application dossier & bank submission assistance",
          ],
        },
        {
          title: "Stand-Up India Scheme",
          description:
            "Structured advisory for eligible SC/ST and women entrepreneurs establishing greenfield manufacturing, services, or trading enterprises.",
          highlights: [
            "Greenfield project feasibility & DPR",
            "Composite loan & margin money planning",
            "Scheduled commercial bank coordination",
          ],
        },
        {
          title: "Other Central & State Schemes",
          description:
            "Advisory for sector-specific schemes including AHIDF, Agri Infra Fund, ZED Certification, and applicable Uttar Pradesh & state industrial policies.",
          highlights: [
            "State industrial subsidy & interest subvention review",
            "Sector-aligned technical & financial documentation",
            "End-to-end compliance & sanction follow-up",
          ],
        },
      ]}
    />
  );
}
