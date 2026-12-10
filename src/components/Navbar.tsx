"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import { siteConfig } from "@/lib/siteConfig";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#101010]/95 backdrop-blur-md border-b border-[#C6A15B]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4 py-3 min-h-[5rem]">
          <Link href="/" className="flex items-center shrink-0">
            <Logo className="w-48 md:w-52 h-auto" dark />
          </Link>

          {/* Single-line Desktop Navigation (whitespace-nowrap prevents any 2-line wrap) */}
          <nav className="hidden xl:flex gap-5 items-center shrink-0">
            {siteConfig.navLinks.map((item) => {
              if ("children" in item && item.children) {
                const isActive =
                  pathname === item.href || item.children.some((c) => pathname === c.href);
                return (
                  <div key={item.label} className="relative group shrink-0">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                        isActive ? "text-[#C6A15B]" : "text-neutral-200 hover:text-[#C6A15B]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 shrink-0" />
                    </Link>
                    <div className="absolute top-full left-0 pt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 -translate-y-1 group-hover:translate-y-0 z-50">
                      <div className="bg-[#181818] border border-[#C6A15B]/25 rounded-2xl shadow-2xl p-2 flex flex-col">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="px-4 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
                          >
                            <div className="text-sm font-bold text-white hover:text-[#C6A15B]">
                              {sub.label}
                            </div>
                            <div className="text-xs text-neutral-400">{sub.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors shrink-0 ${
                    isActive ? "text-[#C6A15B]" : "text-neutral-200 hover:text-[#C6A15B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C6A15B] to-[#B08B45] hover:from-[#DFC285] hover:to-[#C6A15B] text-[#101010] px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all shadow-lg shadow-[#C6A15B]/20 whitespace-nowrap"
            >
              Book Consultation
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          <button
            className="xl:hidden text-neutral-200 hover:text-[#C6A15B] p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="xl:hidden border-t border-[#C6A15B]/20 bg-[#101010] overflow-hidden shadow-xl"
          >
            <div className="px-6 pt-4 pb-8 flex flex-col gap-3">
              {siteConfig.navLinks.map((item) => {
                if ("children" in item && item.children) {
                  return (
                    <div key={item.label} className="border-b border-white/10 pb-2">
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="w-full flex items-center justify-between py-2 text-base font-bold text-neutral-100"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C6A15B] transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="pl-3 flex flex-col gap-2 pt-1">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setIsOpen(false)}
                              className="text-sm text-neutral-300 hover:text-[#C6A15B] py-1"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-bold text-neutral-100 hover:text-[#C6A15B] py-2 border-b border-white/10"
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-gradient-to-r from-[#C6A15B] to-[#B08B45] text-[#101010] text-center px-6 py-3.5 rounded-xl font-extrabold mt-3 shadow-md"
              >
                Book a Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
