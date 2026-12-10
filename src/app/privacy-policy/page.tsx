import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Pinaka Advisory LLP detailing how client contact and business inquiry information is collected, protected, and used.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>

            <div className="space-y-8 text-neutral-700 leading-relaxed text-sm sm:text-base">
              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  1. Introduction
                </h2>
                <p>
                  Welcome to {siteConfig.name}. We respect your privacy and are committed to
                  protecting your personal and business inquiry data. This privacy policy explains
                  how we collect, use, and safeguard information shared through{" "}
                  <strong>pinakaadvisory.com</strong>.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  2. Information We Collect
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Contact &amp; Identity Data:</strong> Full name, email address, mobile
                    number, and city.
                  </li>
                  <li>
                    <strong>Business Inquiry Data:</strong> Business name, business type, advisory
                    service required, and indicative funding requirement range.
                  </li>
                  <li>
                    <strong>Sensitive Documents Policy:</strong> We do <strong>not</strong> collect
                    PAN, Aadhaar, bank statements, or sensitive KYC documents through our public
                    website forms.
                  </li>
                  <li>
                    <strong>Technical Data:</strong> Standard analytics and browser diagnostics
                    used to improve website performance and accessibility.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  3. How We Use Your Data
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>To respond to your consultation requests and evaluate advisory scope.</li>
                  <li>To coordinate business consulting, DPR preparation, and compliance services.</li>
                  <li>To communicate updates regarding your active advisory mandate.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  4. Data Security &amp; Confidentiality
                </h2>
                <p>
                  We restrict access to client information to authorized advisory team members and
                  never sell or rent your contact details to third-party marketers.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  5. Contact Details
                </h2>
                <div className="mt-3 bg-[#F4F1EA] p-5 rounded-2xl border border-black/8 space-y-1.5">
                  <p>
                    <strong>Entity:</strong> {siteConfig.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {siteConfig.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {siteConfig.phone}
                  </p>
                  <p>
                    <strong>Address:</strong> {siteConfig.address.full}
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
