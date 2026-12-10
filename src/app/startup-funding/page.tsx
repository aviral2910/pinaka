import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Startup Funding & Investment Advisory",
  description:
    "Startup Seed Support, Equity Elevator, Investor Readiness, Pitch Deck Preparation, Valuation Support, and Funding Strategy by Pinaka Advisory LLP.",
  alternates: { canonical: "/startup-funding" },
};

export default function StartupFundingPage() {
  return (
    <ServicePageTemplate
      eyebrow="Vertical B — Startup Funding & Investment"
      title="Startup Funding & Investment Advisory"
      subtitle="From early seed grants and incubator applications to investor-grade pitch decks, financial models, and valuation support."
      overview="Early-stage startups face a distinct challenge: translating product vision into credible financial metrics, clean cap tables, and institutional-grade pitch narratives. Pinaka Advisory LLP equips founders with investor readiness, structured funding strategy, and government seed scheme documentation."
      idealFor="DPIIT-recognised startups, pre-seed & seed founders, and scalable ventures preparing for grants, angel rounds, or venture debt."
      deliverables={[
        "Investor-grade Pitch Deck & executive summary",
        "3-to-5 year financial model & unit economics workbook",
        "Valuation support & fundraising roadmap",
        "Startup India Seed Fund (SISFS) & CGSS documentation support",
      ]}
      offerings={[
        {
          title: "Startup Seed Support",
          description:
            "Structured guidance for Startup India Seed Fund Scheme (SISFS), incubator applications, and early proof-of-concept / prototype grants.",
          highlights: [
            "Incubator shortlisting & eligibility review",
            "Grant & convertible debt application dossier",
            "Milestone & fund utilization planning",
          ],
        },
        {
          title: "Equity Elevator & Investor Readiness",
          description:
            "Preparing your startup's business narrative, data room, compliance hygiene, and traction metrics for angel investors and early-stage VCs.",
          highlights: [
            "Data room & compliance readiness checklist",
            "KPI, cohort & unit-economics structuring",
            "Founder pitch & Q&A preparation",
          ],
        },
        {
          title: "Pitch Deck Preparation",
          description:
            "Clear, compelling investor pitch decks balancing market sizing, product differentiation, revenue model, and capital deployment.",
          highlights: [
            "Structured 12-to-15 slide institutional deck",
            "Clear TAM / SAM / SOM & competitive positioning",
            "Financial ask & runway allocation slides",
          ],
        },
        {
          title: "Valuation Support",
          description:
            "Financial modelling and valuation benchmarking to help founders enter investor discussions with defensible numbers.",
          highlights: [
            "DCF & comparable multiples financial modelling",
            "Cap table & dilution scenario analysis",
            "Coordination with registered valuers where required",
          ],
        },
        {
          title: "Funding Strategy",
          description:
            "Blended capital planning across non-dilutive grants, venture debt (CGSS), MSME credit, and equity rounds.",
          highlights: [
            "Stage-appropriate capital mix evaluation",
            "Runway & milestone-linked raise planning",
            "Post-funding compliance roadmap",
          ],
        },
      ]}
    />
  );
}
