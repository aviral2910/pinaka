"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Send, AlertCircle } from "lucide-react";
import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";
import app from "@/lib/firebase";
import { siteConfig } from "@/lib/siteConfig";

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  businessName: string;
  businessType: string;
  city: string;
  serviceRequired: string;
  fundingRequirement: string;
  requiredAmount: string;
  message: string;
  consent: boolean;
  website: string; // Honeypot spam trap
}

const INITIAL_STATE: FormState = {
  fullName: "",
  mobile: "",
  email: "",
  businessName: "",
  businessType: "",
  city: "",
  serviceRequired: "",
  fundingRequirement: "",
  requiredAmount: "",
  message: "",
  consent: false,
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    const value =
      target instanceof HTMLInputElement && target.type === "checkbox"
        ? target.checked
        : target.value;
    setForm((prev) => ({ ...prev, [target.name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot spam protection
    if (form.website.trim() !== "") {
      setStatus("success");
      return;
    }

    if (!form.fullName.trim() || !form.email.trim() || !form.businessName.trim() || !form.businessType || !form.city.trim() || !form.serviceRequired || !form.message.trim()) {
      setErrorMsg("Please fill in all required fields marked with *.");
      return;
    }

    const cleanedMobile = form.mobile.replace(/\D/g, "");
    if (cleanedMobile.length < 10 || cleanedMobile.length > 13) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!form.consent) {
      setErrorMsg("Please accept the privacy & advisory consent checkbox to proceed.");
      return;
    }

    setStatus("submitting");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      // 1. Send structured email notification to info@pinakaadvisory.com via FormSubmit first (fast & reliable)
      const res = await fetch(siteConfig.formSubmitEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: `New Consultation Request: ${form.fullName} (${form.businessName || form.city}) — Pinaka Advisory`,
          _template: "box",
          _captcha: "false",
          "Full Name": form.fullName.trim(),
          "Mobile Number": form.mobile.trim(),
          "Email": form.email.trim(),
          "Business Name": form.businessName.trim(),
          "Business Type": form.businessType,
          "City": form.city.trim(),
          "Service Required": form.serviceRequired,
          "Funding Requirement": form.fundingRequirement || "Not Specified",
          "Required Amount": form.requiredAmount || "Not Applicable",
          "Message": form.message.trim(),
        }),
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        throw new Error("Submission request failed");
      }

      // 2. Best-effort background Firestore lead write (non-blocking so it can never hang the UI)
      try {
        const db = getFirestore(app);
        void addDoc(collection(db, "leads"), {
          fullName: form.fullName.trim(),
          mobile: cleanedMobile,
          email: form.email.trim().toLowerCase(),
          businessName: form.businessName.trim(),
          businessType: form.businessType,
          city: form.city.trim(),
          serviceRequired: form.serviceRequired,
          fundingRequirement: form.fundingRequirement || "Not Specified",
          requiredAmount: form.requiredAmount || "Not Specified",
          message: form.message.trim(),
          consentGiven: true,
          source: "pinakaadvisory.com/contact",
          createdAt: serverTimestamp(),
        }).catch(() => {});
      } catch {
        // Ignore if Firestore is not provisioned
      }

      setStatus("success");
      setForm(INITIAL_STATE);
    } catch {
      clearTimeout(timeoutId);
      setStatus("error");
      setErrorMsg(
        "We could not submit your request right now. Please try again or reach us directly on WhatsApp."
      );
    }
  };

  const inputClass =
    "w-full px-4 py-3 bg-[#F4F1EA]/60 border border-black/15 rounded-xl text-sm text-[#101010] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-transparent transition-all";
  const labelClass = "block text-xs font-bold uppercase tracking-wider text-[#101010] mb-1.5";

  if (status === "success") {
    return (
      <div className="bg-[#FFFFFF] border border-[#C6A15B]/45 rounded-3xl p-8 sm:p-12 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-[#101010] text-[#C6A15B] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-black text-2xl sm:text-3xl font-bold text-[#101010] mb-3">
          Consultation Request Received
        </h3>
        <p className="text-sm sm:text-base text-neutral-600 max-w-md mx-auto mb-6 leading-relaxed">
          Thank you for contacting Pinaka Advisory LLP. Our advisory desk will review your
          requirement and connect with you within 1 business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="inline-flex items-center justify-center gap-2 bg-[#101010] hover:bg-[#242424] text-white font-bold rounded-xl border border-[#C6A15B]/40 transition-all px-6 py-3 text-xs uppercase tracking-wider cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFFFF] border border-black/10 rounded-3xl p-7 sm:p-10 shadow-xs space-y-6"
      noValidate
    >
      <div>
        <h2 className="font-black text-2xl sm:text-3xl font-bold text-[#101010] mb-2">
          Book a Business Consultation
        </h2>
        <p className="text-sm text-neutral-600">
          Share your business profile and requirement below. Our team will respond with next steps.
        </p>
      </div>

      {/* Honeypot field — hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {/* Security & Privacy Notice */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F4F1EA] border border-[#C6A15B]/35 text-xs text-neutral-700 leading-relaxed">
        <Lock className="w-4 h-4 text-[#9E7B3A] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#101010]">Data Safety Notice:</strong> Please do{" "}
          <strong>not</strong> enter or share PAN, Aadhaar, OTPs, or bank statements in this public
          form. Formal documents are collected securely only after consultation.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name <span className="text-[#9E7B3A]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="mobile" className={labelClass}>
            Mobile Number <span className="text-[#9E7B3A]">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            value={form.mobile}
            onChange={handleChange}
            placeholder="+91 98XXXXXXXX"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-[#9E7B3A]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="businessName" className={labelClass}>
            Business Name <span className="text-[#9E7B3A]">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            value={form.businessName}
            onChange={handleChange}
            placeholder="Company / Venture name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="businessType" className={labelClass}>
            Business Type <span className="text-[#9E7B3A]">*</span>
          </label>
          <select
            id="businessType"
            name="businessType"
            required
            value={form.businessType}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select business type</option>
            <option value="Startup (Early / Growth Stage)">Startup (Early / Growth Stage)</option>
            <option value="MSME — Manufacturing">MSME — Manufacturing</option>
            <option value="MSME — Services">MSME — Services</option>
            <option value="MSME — Trading & Retail">MSME — Trading &amp; Retail</option>
            <option value="Planning to Start New Venture">Planning to Start New Venture</option>
          </select>
        </div>

        <div>
          <label htmlFor="city" className={labelClass}>
            City <span className="text-[#9E7B3A]">*</span>
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            value={form.city}
            onChange={handleChange}
            placeholder="e.g., Lucknow, Delhi, Mumbai"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="serviceRequired" className={labelClass}>
            Service Required <span className="text-[#9E7B3A]">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select primary service</option>
            <option value="Government Funding & Subsidy Advisory">
              Government Funding &amp; Subsidy Advisory
            </option>
            <option value="Startup Funding & Investment Advisory">
              Startup Funding &amp; Investment Advisory
            </option>
            <option value="MSME Financial Advisory">MSME Financial Advisory</option>
            <option value="DPR & Financial Documentation (CMA / DSCR)">
              DPR &amp; Financial Documentation (CMA / DSCR)
            </option>
            <option value="Registration & Compliance">Registration &amp; Compliance</option>
            <option value="Business Growth & Digital Solutions">
              Business Growth &amp; Digital Solutions
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="fundingRequirement" className={labelClass}>
            Funding Requirement <span className="text-[#9E7B3A]">*</span>
          </label>
          <select
            id="fundingRequirement"
            name="fundingRequirement"
            required
            value={form.fundingRequirement}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select funding need</option>
            <option value="Government Scheme (CGTMSE / PMEGP / MUDRA / Stand-Up India)">
              Government Scheme (CGTMSE / PMEGP / MUDRA / Stand-Up India)
            </option>
            <option value="MSME Bank Loan / Working Capital">
              MSME Bank Loan / Working Capital
            </option>
            <option value="Startup Seed / Equity Funding">Startup Seed / Equity Funding</option>
            <option value="DPR / CMA Documentation Only">DPR / CMA Documentation Only</option>
            <option value="Registration / Compliance / Strategy Only">
              Registration / Compliance / Strategy Only
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="requiredAmount" className={labelClass}>
          Required Amount (Indicative)
        </label>
        <select
          id="requiredAmount"
          name="requiredAmount"
          value={form.requiredAmount}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="">Select indicative amount range</option>
          <option value="Up to ₹10 Lakh">Up to ₹10 Lakh</option>
          <option value="₹10 Lakh – ₹50 Lakh">₹10 Lakh – ₹50 Lakh</option>
          <option value="₹50 Lakh – ₹2 Crore">₹50 Lakh – ₹2 Crore</option>
          <option value="₹2 Crore – ₹10 Crore">₹2 Crore – ₹10 Crore</option>
          <option value="Above ₹10 Crore">Above ₹10 Crore</option>
          <option value="Not Applicable">Not Applicable</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message / Project Brief <span className="text-[#9E7B3A]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Briefly describe your business, sector, and what support you are looking for..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Consent Checkbox */}
      <label className="flex items-start gap-3 cursor-pointer text-xs text-neutral-600 leading-relaxed">
        <input
          type="checkbox"
          name="consent"
          checked={form.consent}
          onChange={handleChange}
          required
          className="mt-0.5 h-4 w-4 rounded border-black/30 accent-[#101010] shrink-0"
        />
        <span>
          I consent to Pinaka Advisory LLP contacting me regarding this inquiry in accordance with
          the{" "}
          <Link href="/privacy-policy" className="underline text-[#101010] font-semibold">
            Privacy Policy
          </Link>
          . I understand that Pinaka Advisory LLP is an independent advisory firm and final funding
          approval rests solely with the concerned bank or institution.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] font-extrabold rounded-xl shadow-lg shadow-[#C6A15B]/20 transition-all w-full sm:w-auto px-8 py-4 text-sm uppercase tracking-wider disabled:opacity-60 cursor-pointer"
      >
        {status === "submitting" ? "Submitting Inquiry..." : "Submit Consultation Request"}
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
