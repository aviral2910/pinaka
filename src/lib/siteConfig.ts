export const siteConfig = {
  name: "PINAKA ADVISORY LLP",
  shortName: "Pinaka Advisory",
  tagline: "Building Businesses. Enabling Growth.",
  positioning:
    "Complete Business & Financial Advisory for Startups, MSMEs and Entrepreneurs.",
  url: "https://pinakaadvisory.com",
  email: "info@pinakaadvisory.com",
  leadNotifyEndpoint: "https://healing-milestones-api.onrender.com/api/pinaka/lead-notify",
  phone: "+91 8796670959",
  phoneRaw: "918796670959",
  whatsappUrl:
    "https://wa.me/918796670959?text=Hello%20Pinaka%20Advisory%2C%20I%20would%20like%20to%20book%20a%20business%20consultation.",
  address: {
    line1: "PLOT NO 3, Khasra 1896, Kanha Nagar",
    line2: "Kalli Paschim, Lucknow, UP 226014, India",
    full: "PLOT NO 3, Khasra 1896, Kanha Nagar, Kalli Paschim, Lucknow, UP 226014, India",
    city: "Lucknow",
    state: "Uttar Pradesh",
    postalCode: "226014",
    country: "IN",
  },
  workingHours: "Mon – Sat, 9:00 AM – 6:00 PM IST",
  gaMeasurementId: "G-VKRLP7MLPV",
  disclaimer:
    "Pinaka Advisory LLP is an independent business and financial advisory firm. We provide end-to-end consulting, financial documentation, DPR preparation, and coordination support. Final approval, sanctioned loan amount, interest rate, subsidy eligibility, and disbursement decisions rest solely with the respective bank, financial institution, or government authority.",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "All Services", href: "/services", desc: "Complete advisory & consulting suite" },
        { label: "Government Funding", href: "/government-funding", desc: "CGTMSE, PMEGP, MUDRA & Stand-Up India" },
        { label: "Startup Funding", href: "/startup-funding", desc: "Seed support, pitch decks & investor readiness" },
        { label: "MSME Advisory", href: "/msme-advisory", desc: "Term loans, working capital & expansion" },
        { label: "Project Report & DPR", href: "/project-report-dpr", desc: "DPR, CMA data, DSCR & projections" },
        { label: "Registration & Compliance", href: "/registration-compliance", desc: "LLP, Pvt Ltd, Udyam, GST & ROC" },
      ],
    },
    { label: "Our Process", href: "/our-process" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Resources", href: "/resources" },
    { label: "Contact Us", href: "/contact" },
  ],
  footerLinks: {
    advisory: [
      { label: "Government Funding", href: "/government-funding" },
      { label: "Startup Funding", href: "/startup-funding" },
      { label: "MSME Advisory", href: "/msme-advisory" },
      { label: "Project Report & DPR", href: "/project-report-dpr" },
      { label: "Registration & Compliance", href: "/registration-compliance" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Our Process", href: "/our-process" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Resources & Schemes", href: "/resources" },
      { label: "Contact Us", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-conditions" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
} as const;
