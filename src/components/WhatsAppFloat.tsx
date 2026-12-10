import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Pinaka Advisory LLP on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#101010] text-[#DFC285] border border-[#C6A15B]/60 shadow-2xl hover:bg-[#C6A15B] hover:text-[#101010] transition-all"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">
        WhatsApp Consultation
      </span>
    </a>
  );
}
