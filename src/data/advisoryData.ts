export interface ServicePillar {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  items: string[];
  deliverables: string[];
  idealFor: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "government-funding",
    code: "A",
    title: "Government Funding & Subsidy Advisory",
    shortTitle: "Government Funding",
    href: "/government-funding",
    summary:
      "Structured assessment, documentation, and coordination for central and state MSME funding and credit guarantee schemes.",
    items: [
      "CGTMSE-related assistance",
      "PMEGP (Prime Minister's Employment Generation Programme)",
      "MUDRA (Shishu, Kishor & Tarun)",
      "Stand-Up India",
      "Other applicable central & state government schemes",
    ],
    deliverables: [
      "Scheme eligibility & suitability assessment",
      "Bankable DPR and financial projection pack",
      "Portal & bank application preparation support",
      "Bank query resolution and follow-up coordination",
    ],
    idealFor: "Manufacturing units, service enterprises, first-generation entrepreneurs, and expanding MSMEs.",
  },
  {
    id: "startup-funding",
    code: "B",
    title: "Startup Funding & Investment Advisory",
    shortTitle: "Startup Funding",
    href: "/startup-funding",
    summary:
      "Preparing early-stage and growth startups for institutional grants, seed capital, and equity fundraising.",
    items: [
      "Startup Seed Support",
      "Equity Elevator",
      "Investor Readiness",
      "Pitch Deck Preparation",
      "Valuation Support",
      "Funding Strategy",
    ],
    deliverables: [
      "Investor-grade pitch deck & narrative",
      "3-to-5 year financial model & unit economics",
      "Valuation support & funding roadmap",
      "Startup India Seed Fund & incubator documentation",
    ],
    idealFor: "DPIIT-recognised startups, early-stage founders, and technology-led growth ventures.",
  },
  {
    id: "msme-advisory",
    code: "C",
    title: "MSME Financial Advisory",
    shortTitle: "MSME Advisory",
    href: "/msme-advisory",
    summary:
      "Comprehensive debt structuring, capital planning, and feasibility analysis to support sustainable MSME growth.",
    items: [
      "Business Loans",
      "Term Loans",
      "Working Capital (CC / OD)",
      "Business Expansion Planning",
      "Financial Feasibility",
    ],
    deliverables: [
      "Working capital & term loan requirement sizing",
      "Bank-ready financial feasibility & viability study",
      "Existing debt restructuring & lender comparison",
      "Sanction & disbursement documentation support",
    ],
    idealFor: "Established MSMEs planning machinery upgrades, capacity expansion, or working capital limits.",
  },
  {
    id: "project-report-dpr",
    code: "D",
    title: "DPR & Financial Documentation",
    shortTitle: "Project Report & DPR",
    href: "/project-report-dpr",
    summary:
      "Accurate, bank-compliant financial documentation structured to meet public and private sector bank appraisal norms.",
    items: [
      "Detailed Project Report (DPR)",
      "CMA Data (Credit Monitoring Arrangement)",
      "Financial Projections",
      "Projected Balance Sheet",
      "Profit & Loss Statement",
      "Cash Flow Statement",
      "DSCR (Debt Service Coverage Ratio)",
      "Break-even Analysis",
    ],
    deliverables: [
      "Complete bankable Detailed Project Report (DPR)",
      "Multi-year CMA Data workbook aligned to bank norms",
      "Sensitivity, DSCR, IRR & Break-even schedules",
      "Revisions aligned with specific bank credit queries",
    ],
    idealFor: "Businesses applying for term loans, working capital, CGTMSE, PMEGP, or expansion finance.",
  },
  {
    id: "registration-compliance",
    code: "E",
    title: "Registration & Compliance",
    shortTitle: "Registration & Compliance",
    href: "/registration-compliance",
    summary:
      "Foundational entity incorporation, statutory registrations, and ongoing regulatory coordination.",
    items: [
      "LLP / Private Limited Registration",
      "Udyam Registration",
      "GST Registration & Filing Coordination",
      "Startup India Recognition Assistance",
      "ROC and statutory coordination",
    ],
    deliverables: [
      "Entity structuring & incorporation filing",
      "Udyam MSME & GST registration certificates",
      "Startup India / DPIIT recognition application pack",
      "Annual ROC and statutory compliance calendar",
    ],
    idealFor: "New founders formalizing their entity and MSMEs ensuring bank-ready statutory compliance.",
  },
  {
    id: "business-growth-digital",
    code: "F",
    title: "Business Growth & Digital Solutions",
    shortTitle: "Business Growth & Digital",
    href: "/services#business-growth-digital",
    summary:
      "Strategic market positioning, digital infrastructure, and brand credibility to accelerate revenue growth.",
    items: [
      "Business Strategy",
      "Website Development",
      "Branding",
      "Digital Marketing",
      "Business Growth Consulting",
    ],
    deliverables: [
      "Go-to-market & business growth roadmap",
      "Corporate brand identity & website development",
      "Digital visibility & lead generation systems",
      "Ongoing strategic advisory reviews",
    ],
    idealFor: "Growth-stage MSMEs and startups building a strong commercial and digital footprint.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Initial Business Consultation",
    description:
      "We understand your business model, current operations, growth objectives, and funding timeline in a structured discovery call.",
  },
  {
    step: "02",
    title: "Business & Funding Requirement Assessment",
    description:
      "Detailed evaluation of capital needs, promoter profile, existing financials, and eligibility criteria across funding avenues.",
  },
  {
    step: "03",
    title: "Scheme and Bank Selection",
    description:
      "Shortlisting the most relevant government schemes, credit guarantee options, and suitable public/private sector banks or lenders.",
  },
  {
    step: "04",
    title: "DPR & Financial Documentation",
    description:
      "Preparing bankable Detailed Project Reports (DPR), CMA Data, multi-year financial projections, DSCR, Cash Flow, and Break-even analysis.",
  },
  {
    step: "05",
    title: "Application Preparation & Submission Assistance",
    description:
      "Organizing the complete application dossier, verifying statutory records, and assisting with accurate portal and bank submissions.",
  },
  {
    step: "06",
    title: "Bank Coordination & Query Assistance",
    description:
      "Supporting you through bank appraisal discussions, technical clarifications, and credit officer financial queries.",
  },
  {
    step: "07",
    title: "Sanction Formalities & Disbursement Documentation Support",
    description:
      "Guiding post-sanction compliance, margin money documentation, and disbursement paperwork until execution.",
  },
] as const;

export const GENUINE_TESTIMONIALS = [
  {
    name: "Ramesh Kumar",
    company: "TechFlow Solutions",
    service: "Startup India Recognition",
    quote:
      "Pinaka Advisory made our Startup India registration seamless. We got our DIPP recognition within weeks!",
  },
  {
    name: "Sunita Sharma",
    company: "Organic Bakes",
    service: "MUDRA Loan Advisory",
    quote:
      "Securing the MUDRA loan was a breeze thanks to their incredible team. They handled all the bank paperwork.",
  },
  {
    name: "Vikram Singh",
    company: "VKS Manufacturing",
    service: "GST & ROC Compliance",
    quote:
      "Their compliance services are top-notch. I never have to worry about GST or ROC filings anymore.",
  },
] as const;

export const FAQS = [
  {
    question: "Does Pinaka Advisory guarantee loan or government scheme approval?",
    answer:
      "No. Pinaka Advisory LLP is an independent business and financial advisory firm. We prepare bankable documentation, DPRs, CMA data, and guide you through the complete process, but final approval, sanctioned loan amount, interest rate, and disbursement decisions are always made solely by the concerned bank, financial institution, or government authority.",
  },
  {
    question: "How is Pinaka Advisory different from portals that only share scheme information?",
    answer:
      "We do not stop at telling you which scheme exists. Our USP is end-to-end execution support — from initial eligibility assessment and scheme/bank selection to Detailed Project Report (DPR) & CMA preparation, application submission assistance, bank query handling, and post-sanction disbursement documentation.",
  },
  {
    question: "What financial documents are included in your DPR & CMA preparation?",
    answer:
      "Our DPR & financial documentation covers the business overview, market feasibility, capital expenditure plan, CMA Data, Projected Balance Sheet, Profit & Loss Statement, Cash Flow Statement, DSCR (Debt Service Coverage Ratio), and Break-even Analysis aligned with banking norms.",
  },
  {
    question: "Can startups and new entrepreneurs without collateral explore government-backed funding?",
    answer:
      "Yes, depending on business viability and lender eligibility criteria, schemes such as CGTMSE, MUDRA, PMEGP, Stand-Up India, and Startup India Seed Support are structured to assist eligible micro, small enterprises, and startups. We assess your profile first to identify realistic options.",
  },
  {
    question: "Do I need to upload PAN, Aadhaar, or bank statements on the website contact form?",
    answer:
      "No. For your data privacy and security, we never ask for PAN, Aadhaar, or bank statements on our public website contact form. Document collection happens only after formal engagement through secure, direct channels.",
  },
  {
    question: "Do you support businesses outside Lucknow / Uttar Pradesh?",
    answer:
      "Yes. While our office is based in Lucknow, Uttar Pradesh, we serve startups, MSMEs, and entrepreneurs across India through our structured digital consultation and documentation workflow.",
  },
] as const;
