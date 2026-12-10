import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { siteConfig } from "@/lib/siteConfig";
import { FAQS } from "@/data/advisoryData";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "Complete business and financial advisory for startups, MSMEs, and entrepreneurs across India — government funding assistance, DPR & CMA preparation, startup fundraising, and compliance.",
  keywords: [
    "Pinaka Advisory LLP",
    "MSME Advisory India",
    "Government Funding Consultants",
    "CGTMSE Loan Advisory",
    "PMEGP Project Report",
    "DPR and CMA Data Preparation",
    "Startup India Funding Advisory",
    "Business Registration Lucknow",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.positioning,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.positioning,
  },
  alternates: {
    canonical: "/",
  },
};

const themeInitScript = `
(function() {
  try {
    var supported = ['light', 'dark'];
    var params = new URLSearchParams(window.location.search);
    var urlTheme = (params.get('theme') || '').toLowerCase();
    if (supported.indexOf(urlTheme) !== -1) {
      document.documentElement.setAttribute('data-theme', urlTheme);
      return;
    }
    var cached = (localStorage.getItem('pinaka_site_theme') || '').toLowerCase();
    if (supported.indexOf(cached) !== -1) {
      document.documentElement.setAttribute('data-theme', cached);
    }
  } catch (e) {}
})();
`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      description: siteConfig.positioning,
      areaServed: "IN",
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.line1,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#F4F1EA] text-[#101010] selection:bg-[#C6A15B] selection:text-[#101010]">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${siteConfig.gaMeasurementId}');
          `}
        </Script>
        <ThemeProvider />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
