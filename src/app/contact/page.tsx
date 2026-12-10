import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us & Book a Consultation",
  description:
    "Contact Pinaka Advisory LLP for business consulting, government funding assistance, DPR & CMA preparation, and compliance support across India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#101010]">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Contact Pinaka Advisory LLP"
          title="Speak With Our Advisory Desk"
          subtitle="Start with a structured consultation to assess your business goals, funding eligibility, and documentation requirements."
          ctaLabel="WhatsApp Advisory Desk"
          ctaHref={siteConfig.whatsappUrl}
        />

        <section className="py-20 bg-[#F4F1EA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Office Details */}
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-[#101010] text-white rounded-3xl p-7 border border-[#C6A15B]/30 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                    Direct Channels
                  </p>
                  <h2 className="font-black text-2xl font-bold text-white">
                    Pinaka Advisory Office
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-neutral-300">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-400 uppercase tracking-wider">Phone</p>
                      <a href={`tel:${siteConfig.phoneRaw}`} className="font-semibold text-white hover:text-[#C6A15B]">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-400 uppercase tracking-wider">Email</p>
                      <a href={`mailto:${siteConfig.email}`} className="font-semibold text-white hover:text-[#C6A15B]">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-400 uppercase tracking-wider">Address</p>
                      <p className="text-neutral-200 leading-relaxed">
                        {siteConfig.address.line1}
                        <br />
                        {siteConfig.address.line2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-400 uppercase tracking-wider">Hours</p>
                      <p className="text-neutral-200">{siteConfig.workingHours}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] font-extrabold rounded-xl shadow-lg shadow-[#C6A15B]/20 transition-all w-full py-3.5 text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right 10-Field Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
