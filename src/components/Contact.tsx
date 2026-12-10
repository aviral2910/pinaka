import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import ContactForm from "./ContactForm";
import { siteConfig } from "@/lib/siteConfig";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 bg-[#F4F1EA] border-t border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[#101010] mb-5">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9E7B3A] via-[#C6A15B] to-[#B08B45]">
              Touch
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-neutral-600 font-medium">
            Have questions about government funding, DPR &amp; CMA preparation, or business
            registration? Our advisory desk is here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-[#101010] text-white p-8 rounded-3xl border border-[#C6A15B]/30 space-y-6 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="bg-[#C6A15B]/15 p-3.5 rounded-xl text-[#C6A15B] shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] mb-1">
                    Call Us
                  </h3>
                  <a href={`tel:${siteConfig.phoneRaw}`} className="text-white font-bold hover:text-[#DFC285]">
                    {siteConfig.phone}
                  </a>
                  <p className="text-neutral-400 text-xs mt-1">{siteConfig.workingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#C6A15B]/15 p-3.5 rounded-xl text-[#C6A15B] shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] mb-1">
                    Email Us
                  </h3>
                  <a href={`mailto:${siteConfig.email}`} className="text-white font-bold hover:text-[#DFC285]">
                    {siteConfig.email}
                  </a>
                  <p className="text-neutral-400 text-xs mt-1">Direct Advisory Desk</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#C6A15B]/15 p-3.5 rounded-xl text-[#C6A15B] shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] mb-1">
                    Visit Us
                  </h3>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#C6A15B]/15 p-3.5 rounded-xl text-[#C6A15B] shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] mb-1">
                    Hours
                  </h3>
                  <p className="text-neutral-300 text-sm">{siteConfig.workingHours}</p>
                </div>
              </div>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Consultation
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
