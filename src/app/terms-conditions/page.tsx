import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of Pinaka Advisory LLP's website and independent business, financial, and documentation advisory services.",
  alternates: { canonical: "/terms-conditions" },
};

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] border border-black/10 p-8 sm:p-12 rounded-3xl shadow-xs">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-2">
              Legal &amp; Governance
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#101010] mb-8">
              Terms &amp; Conditions
            </h1>

            <div className="space-y-8 text-neutral-700 leading-relaxed text-sm sm:text-base">
              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  1. Agreement to Terms
                </h2>
                <p>
                  By accessing <strong>pinakaadvisory.com</strong> or engaging {siteConfig.name},
                  you agree to be bound by these Terms and Conditions.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  2. Independent Advisory Scope &amp; No Approval Guarantee
                </h2>
                <p>{siteConfig.disclaimer}</p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  3. Client Responsibilities
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    All business, financial, and promoter information provided to Pinaka Advisory
                    LLP must be true, accurate, and complete.
                  </li>
                  <li>
                    Clients must not submit sensitive identity documents (PAN, Aadhaar, bank
                    statements) through public website contact forms.
                  </li>
                  <li>
                    Timely responses to bank or portal queries are essential to keep applications
                    progressing smoothly.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  4. Fees &amp; Engagement
                </h2>
                <p>
                  All advisory and documentation fees are communicated transparently in writing
                  prior to commencement of work.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  5. Intellectual Property &amp; Limitation of Liability
                </h2>
                <p>
                  All content, branding, and documentation frameworks on this website belong to{" "}
                  {siteConfig.name}. We shall not be liable for indirect or consequential damages
                  arising from third-party bank, lender, or government authority decisions.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
