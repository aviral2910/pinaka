import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Registration & Compliance Advisory",
  description:
    "LLP & Private Limited Registration, Udyam Registration, GST, Startup India Recognition Assistance, and ROC statutory coordination by Pinaka Advisory LLP.",
  alternates: { canonical: "/registration-compliance" },
};

export default function RegistrationCompliancePage() {
  return (
    <ServicePageTemplate
      eyebrow="Vertical E — Registration & Compliance"
      title="Business Registration & Statutory Compliance"
      subtitle="Clean entity structuring, statutory registrations, and ongoing ROC/GST coordination so your business stays funding-ready."
      overview="Banks, investors, and government portals inspect statutory hygiene before evaluating funding applications. Pinaka Advisory LLP helps founders choose the right entity structure, complete core registrations accurately, and stay current with GST and ROC filings."
      idealFor="New entrepreneurs incorporating their business, startups applying for Startup India recognition, and MSMEs maintaining clean bank-ready compliance."
      showFundingDisclaimer={false}
      deliverables={[
        "Entity incorporation certificates, MOA/AOA or LLP Agreement",
        "Udyam MSME Registration & GST Registration documentation",
        "Startup India / DPIIT recognition application preparation",
        "Annual ROC & statutory compliance tracking calendar",
      ]}
      offerings={[
        {
          title: "LLP / Private Limited Registration",
          description:
            "End-to-end entity selection and incorporation support across Private Limited, LLP, One Person Company (OPC), and Partnership structures.",
          highlights: [
            "Name reservation, DSC & DIN coordination",
            "MOA, AOA & LLP Agreement drafting support",
            "PAN, TAN & bank account opening pack",
          ],
        },
        {
          title: "Udyam Registration",
          description:
            "Official MSME Udyam registration enabling access to priority-sector MSME lending, CGTMSE, and government tender benefits.",
          highlights: [
            "Accurate NIC code & activity classification",
            "Udyam certificate generation & updates",
            "Alignment with GST & turnover thresholds",
          ],
        },
        {
          title: "GST Registration & Coordination",
          description:
            "Timely GST registration and ongoing return filing coordination to maintain clean financial records for bank credit appraisal.",
          highlights: [
            "New GSTIN registration & amendments",
            "Monthly / quarterly return filing coordination",
            "Reconciliation alignment for bank loans",
          ],
        },
        {
          title: "Startup India Recognition Assistance",
          description:
            "Complete application preparation and innovation write-up support for eligible startups seeking official DPIIT recognition.",
          highlights: [
            "Eligibility & entity structure verification",
            "Innovation & scalability brief preparation",
            "Startup India portal filing & query support",
          ],
        },
        {
          title: "ROC & Statutory Coordination",
          description:
            "Annual MCA/ROC filings, director KYC, and statutory record maintenance to keep your company compliant and investor-ready.",
          highlights: [
            "Annual ROC returns & financial filing coordination",
            "Event-based filings & statutory registers",
            "Compliance calendar & renewal alerts",
          ],
        },
      ]}
    />
  );
}
