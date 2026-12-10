"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles, TrendingUp, Users, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-24 lg:pb-32 bg-[#FAFAF8] text-[#0F1F1C]">
      {/* Subtle emerald & gold ambient washes */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-[520px] h-[520px] bg-[#0D3B36]/5 rounded-full blur-[120px]"></div>
        <div className="absolute top-40 -left-20 w-[420px] h-[420px] bg-[#C9A227]/10 rounded-full blur-[110px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D3B36]/8 border border-[#0D3B36]/15 text-[#0D3B36] text-xs font-bold uppercase tracking-wider mb-6 shadow-xs">
              <Sparkles className="h-4 w-4 text-[#C9A227]" />
              Pinaka — Your Strategic Growth Partner
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F1F1C] leading-[1.15] mb-6">
              Your Business Deserves the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D3B36] via-[#14534C] to-[#C9A227]">Right Growth Partner.</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 max-w-xl leading-relaxed font-medium">
              Empowering Indian Startups & MSMEs to Grow and Build an Atmanirbhar Bharat. Expert consulting for government funding, compliance, and strategy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="#contact" className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-[#0D3B36] to-[#14534C] hover:from-[#14534C] hover:to-[#1B6B62] text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-[#0D3B36]/20 border border-[#C9A227]/30">
                Free Consultation
                <ArrowRight className="h-5 w-5 text-[#E6C75A]" />
              </Link>
              <Link href="#services" className="inline-flex justify-center items-center gap-2 bg-white hover:bg-[#0D3B36]/5 text-[#0D3B36] border border-[#0D3B36]/20 hover:border-[#0D3B36]/40 px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xs">
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#0D3B36]/10">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Shield className="h-5 w-5 text-[#C9A227]" /> Govt. Recognized
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Users className="h-5 w-5 text-[#C9A227]" /> 2000+ MSMEs
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <TrendingUp className="h-5 w-5 text-[#C9A227]" /> Pan India Reach
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg aspect-square rounded-[2rem] overflow-hidden shadow-2xl border border-[#0D3B36]/15">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0D3B36]/75 via-[#0D3B36]/20 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
                alt="Consulting Meeting" 
                className="w-full h-full object-cover"
              />
              
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-[#C9A227]/30 z-20">
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-br from-[#0D3B36] to-[#14534C] p-4 rounded-xl shadow-md">
                    <TrendingUp className="h-8 w-8 text-[#E6C75A]" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-[#0F1F1C]">₹10L - ₹1Cr+</div>
                    <div className="text-sm text-[#B88F1E] font-bold uppercase tracking-wider">Funding Unlocked</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
