import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and Cancellation Policy for Pinaka Advisory LLP consultancy and financial documentation services.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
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
              Refund &amp; Cancellation Policy
            </h1>

            <div className="space-y-8 text-neutral-700 leading-relaxed text-sm sm:text-base">
              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  1. General Policy
                </h2>
                <p>
                  At {siteConfig.name}, our advisory and financial documentation work involves
                  dedicated analyst hours from the moment an engagement begins. Refunds are
                  governed transparently by the terms below.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  2. Non-Refundable Services Once Commenced
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Initial advisory consultations already delivered.</li>
                  <li>
                    Drafting of Detailed Project Reports (DPR), CMA Data, and financial models once
                    work has commenced.
                  </li>
                  <li>Statutory government fees or challans paid on your behalf.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-[#101010] mb-3">
                  3. Requesting a Refund
                </h2>
                <p>
                  To request a cancellation or refund for eligible cases (such as cancellation
                  before work begins or duplicate payment), email{" "}
                  <strong>{siteConfig.email}</strong> with your invoice number and payment details.
                  Approved refunds are processed within 7–14 business days.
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
