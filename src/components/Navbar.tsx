"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#0D3B36]/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 min-h-[5.5rem]">
          <Link href="/" className="flex items-center">
            <Logo className="w-56 md:w-64 h-auto" />
          </Link>
          
          <nav className="hidden xl:flex gap-6 items-center">
            <Link href="/" className="text-sm font-semibold text-slate-700 hover:text-[#0D3B36] transition-colors uppercase tracking-wide">Home</Link>
            <Link href="/#about" className="text-sm font-semibold text-slate-700 hover:text-[#0D3B36] transition-colors uppercase tracking-wide">About</Link>
            
            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 group-hover:text-[#0D3B36] transition-colors uppercase tracking-wide py-2">
                Services
                <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 w-64 bg-white border border-[#0D3B36]/12 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left -translate-y-2 group-hover:translate-y-0 z-50">
                <div className="py-2 flex flex-col">
                  <Link href="/#services" className="px-4 py-3 text-sm text-slate-700 hover:text-[#0D3B36] hover:bg-[#0D3B36]/5 transition-colors">Government Grants</Link>
                  <Link href="/#services" className="px-4 py-3 text-sm text-slate-700 hover:text-[#0D3B36] hover:bg-[#0D3B36]/5 transition-colors">MSME Loans</Link>
                  <Link href="/#services" className="px-4 py-3 text-sm text-slate-700 hover:text-[#0D3B36] hover:bg-[#0D3B36]/5 transition-colors">Startup Funding</Link>
                  <Link href="/#services" className="px-4 py-3 text-sm text-slate-700 hover:text-[#0D3B36] hover:bg-[#0D3B36]/5 transition-colors">Registration & Compliance</Link>
                  <Link href="/#services" className="px-4 py-3 text-sm text-slate-700 hover:text-[#0D3B36] hover:bg-[#0D3B36]/5 transition-colors">Digital Services</Link>
                </div>
              </div>
            </div>

            <Link href="/schemes" className="text-sm font-semibold text-slate-700 hover:text-[#0D3B36] transition-colors uppercase tracking-wide">Schemes</Link>
            <Link href="/#process" className="text-sm font-semibold text-slate-700 hover:text-[#0D3B36] transition-colors uppercase tracking-wide">Process</Link>
            <Link href="/#testimonials" className="text-sm font-semibold text-slate-700 hover:text-[#0D3B36] transition-colors uppercase tracking-wide">Testimonials</Link>
            <Link href="/#contact" className="text-sm font-semibold text-slate-700 hover:text-[#0D3B36] transition-colors uppercase tracking-wide">Contact</Link>
          </nav>

          <div className="hidden xl:flex">
            <button 
              onClick={() => window.dispatchEvent(new Event('openEligibilityPopup'))}
              className="bg-gradient-to-r from-[#0D3B36] to-[#14534C] hover:from-[#14534C] hover:to-[#1B6B62] text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md shadow-[#0D3B36]/20 border border-[#C9A227]/40 whitespace-nowrap cursor-pointer"
            >
              Check Eligibility
            </button>
          </div>

          <button 
            className="xl:hidden text-[#0D3B36] p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="xl:hidden border-t border-[#0D3B36]/10 bg-[#FAFAF8] overflow-hidden shadow-xl"
          >
            <div className="px-6 pt-4 pb-8 flex flex-col gap-6">
              <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#0F1F1C] hover:text-[#0D3B36]">Home</Link>
              <Link href="/#about" onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#0F1F1C] hover:text-[#0D3B36]">About Us</Link>
              <Link href="/#services" onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#0F1F1C] hover:text-[#0D3B36]">Services</Link>
              <Link href="/schemes" onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#0F1F1C] hover:text-[#0D3B36]">Schemes</Link>
              <Link href="/#process" onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#0F1F1C] hover:text-[#0D3B36]">Process</Link>
              <Link href="/#testimonials" onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#0F1F1C] hover:text-[#0D3B36]">Testimonials</Link>
              <Link href="/#contact" onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#0F1F1C] hover:text-[#0D3B36]">Contact</Link>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  window.dispatchEvent(new Event('openEligibilityPopup'));
                }}
                className="bg-gradient-to-r from-[#0D3B36] to-[#14534C] text-white text-center px-6 py-4 rounded-xl font-bold mt-4 shadow-md"
              >
                Check Eligibility
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
