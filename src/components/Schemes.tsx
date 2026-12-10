"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Schemes() {
  const [formData, setFormData] = useState({
    businessName: '',
    contactNumber: '',
    businessType: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("https://formsubmit.co/ajax/info@pinakaadvisory.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `📞 Callback Request: ${formData.businessName} - Pinaka Advisory`,
          _template: "box",
          _captcha: "false",
          "🏢 Business Name": formData.businessName,
          "📱 Contact Number": formData.contactNumber,
          "🏷️ Business Type": formData.businessType || "Not Selected"
        })
      });
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ businessName: '', contactNumber: '', businessType: '' });
      }, 5000);
    } catch (error) {
      console.error("Error submitting callback form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const schemes = [
    "Pradhan Mantri MUDRA Yojana (PMMY)",
    "Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)",
    "Startup India Seed Fund Scheme",
    "PMEGP (Prime Minister's Employment Generation Programme)",
    "Stand-Up India Scheme",
    "MSME Business Loans in 59 Minutes"
  ];

  return (
    <section id="schemes" className="scroll-mt-24 py-24 bg-[#0D3B36] relative overflow-hidden">
      
      {/* Decorative golden glow */}
      <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] bg-[#C9A227]/15 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-6 leading-tight">
              Unlock Government <span className="text-[#E6C75A]">Schemes & Funding</span>
            </h2>
            <p className="text-xl text-emerald-100/80 mb-10 leading-relaxed font-medium">
              Many MSMEs and Startups miss out on government benefits due to lack of awareness or complex paperwork. We bridge that gap with 100% transparency.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {schemes.map((scheme, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/8 hover:bg-white/12 transition-colors p-4 rounded-xl border border-white/15 backdrop-blur-sm">
                  <CheckCircle2 className="h-6 w-6 text-[#E6C75A] shrink-0" />
                  <span className="font-semibold text-white">{scheme}</span>
                </div>
              ))}
            </div>

            <a href="/schemes" className="inline-flex items-center gap-2 text-[#E6C75A] font-bold text-lg hover:text-white transition-colors group">
              Explore All Schemes Detail
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white border border-[#C9A227]/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#C9A227] via-[#E6C75A] to-[#0D3B36]"></div>
            
            <h3 className="text-2xl font-bold text-[#0F1F1C] mb-6">Check Your Eligibility Today</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Business Name</label>
                <input
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAFAF8] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none text-[#0F1F1C] transition-all placeholder:text-slate-400"
                  placeholder="Enter business name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Contact Number</label>
                <input
                  type="tel"
                  required
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAFAF8] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none text-[#0F1F1C] transition-all placeholder:text-slate-400"
                  placeholder="Enter mobile number"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Business Type</label>
                <select
                  required
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAFAF8] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none text-[#0F1F1C] transition-all appearance-none"
                >
                  <option value="">Select Type</option>
                  <option value="New Startup">New Startup</option>
                  <option value="Existing MSME">Existing MSME</option>
                  <option value="Individual/Freelancer">Individual/Freelancer</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full bg-gradient-to-r from-[#0D3B36] to-[#14534C] hover:from-[#14534C] hover:to-[#1B6B62] text-white py-4 rounded-xl font-bold text-lg mt-4 transition-all shadow-lg shadow-[#0D3B36]/20 border border-[#C9A227]/30 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : isSuccess ? 'Callback Requested! ✓' : 'Get Callback'}
              </button>
            </form>
            <p className="text-xs text-center text-slate-500 mt-5">
              By submitting, you agree to our terms. 100% Privacy Guaranteed.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
