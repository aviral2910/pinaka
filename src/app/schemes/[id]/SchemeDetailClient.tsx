"use client";

import { motion } from 'framer-motion';
import { SchemeData } from '@/data/schemes';
import { IndianRupee, Percent, Clock, FileCheck, CheckCircle2, FileText, Activity } from 'lucide-react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SchemeDetailClient({ scheme }: { scheme: SchemeData }) {
  const handleOpenPopup = () => {
    window.dispatchEvent(new Event('openEligibilityPopup'));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      
      <Link href="/schemes" className="inline-flex items-center gap-2 text-slate-600 hover:text-[#0D3B36] transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Schemes
      </Link>

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-[#0D3B36]/15 rounded-3xl p-8 lg:p-12 mb-12 relative overflow-hidden"
      >
        <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${scheme.color}`}></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#0D3B36]/8 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-10 items-start lg:items-center justify-between">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-[#0D3B36]/5 border border-[#0D3B36]/15 text-slate-700 mb-6">
              {scheme.badge}
            </span>
            <h1 className="text-4xl lg:text-5xl font-black text-[#0F1F1C] mb-4 leading-tight">
              {scheme.name}
            </h1>
            <p className="text-xl text-slate-600 font-medium mb-6">
              {scheme.subtitle}
            </p>
            <p className="text-slate-700 leading-relaxed text-lg mb-8">
              {scheme.overview}
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={handleOpenPopup} className="bg-gradient-to-r from-[#0D3B36] to-[#14534C] hover:from-[#14534C] hover:to-[#1B6B62] text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-[#0D3B36]/20 transition-all flex items-center gap-2">
                Check Eligibility Now
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-auto bg-[#FAFAF8] border border-[#0D3B36]/15 rounded-2xl p-6 min-w-[300px] shadow-xl">
            <h3 className="text-[#0F1F1C] font-bold text-lg mb-6 border-b border-[#0D3B36]/15 pb-4">Key Highlights</h3>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${scheme.color} bg-opacity-10 backdrop-blur-sm`}>
                  <IndianRupee className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Funding Range</p>
                  <p className="font-semibold text-[#0F1F1C]">{scheme.range}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${scheme.color} bg-opacity-10 backdrop-blur-sm`}>
                  <Percent className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Subsidy/Grant</p>
                  <p className="font-semibold text-[#0F1F1C]">{scheme.subsidy}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${scheme.color} bg-opacity-10 backdrop-blur-sm`}>
                  <FileCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Collateral</p>
                  <p className="font-semibold text-[#0F1F1C]">{scheme.collateral}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${scheme.color} bg-opacity-10 backdrop-blur-sm`}>
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Success Rate</p>
                  <p className="font-semibold text-[#0D3B36]">{scheme.success}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Details Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border border-[#0D3B36]/15 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold text-[#0F1F1C] mb-6 flex items-center gap-3">
              <CheckCircle2 className="text-[#0D3B36]" />
              Who is Eligible?
            </h2>
            <ul className="space-y-4">
              {scheme.eligibility.map((item, i) => (
                <li key={i} className="flex gap-4 text-slate-700">
                  <span className="w-6 h-6 rounded-full bg-[#0D3B36]/12 text-[#0D3B36] flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-[#0D3B36]/15 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold text-[#0F1F1C] mb-6 flex items-center gap-3">
              <FileText className="text-[#B88F1E]" />
              Key Benefits
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {scheme.benefits.map((item, i) => (
                <div key={i} className="bg-[#FAFAF8] border border-[#0D3B36]/12 rounded-2xl p-5 flex items-start gap-3">
                  <CheckCircle2 className="text-[#0D3B36] w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white border border-[#0D3B36]/15 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold text-[#0F1F1C] mb-6 flex items-center gap-3">
              <FileCheck className="text-[#0D3B36]" />
              Required Documents
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {scheme.documents.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-700 bg-[#0D3B36]/5 p-4 rounded-xl border border-[#0D3B36]/12">
                  <FileCheck className="w-5 h-5 text-slate-600 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#0D3B36]/5 border border-[#0D3B36]/20 rounded-3xl p-8 relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-xl font-bold text-[#0F1F1C] mb-6">Application Process</h2>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
                {scheme.process.map((step, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#0D3B36]/20 bg-[#FAFAF8] text-[#0D3B36] font-bold text-sm shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      {i + 1}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-[#FAFAF8]/50 border border-[#0D3B36]/15">
                      <div className="font-bold text-[#0F1F1C] text-sm mb-1">{step.step}</div>
                      <div className="text-slate-600 text-xs leading-relaxed">{step.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>

    </div>
  );
}

// Need to import ArrowRight for the button
import { ArrowRight } from 'lucide-react';
