"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { siteConfig } from "@/lib/siteConfig";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#101010]/95 backdrop-blur-md border-b border-[#C6A15B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center shrink-0" aria-label="Pinaka Advisory LLP Home">
            <Logo className="w-52 sm:w-60 h-auto" dark />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary Navigation">
            {siteConfig.navLinks.map((item) => {
              if ("children" in item && item.children) {
                const isActive =
                  pathname === item.href ||
                  item.children.some((c) => pathname === c.href);
                return (
                  <div key={item.label} className="relative group">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isActive ? "text-[#C6A15B]" : "text-neutral-200 hover:text-[#C6A15B]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                    </Link>

                    <div className="absolute left-0 top-full pt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                      <div className="bg-[#161616] border border-[#C6A15B]/25 rounded-2xl shadow-2xl p-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group/sub"
                          >
                            <div className="text-sm font-semibold text-white group-hover/sub:text-[#C6A15B] transition-colors">
                              {sub.label}
                            </div>
                            <div className="text-xs text-neutral-400 mt-0.5">{sub.desc}</div>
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
                  className={`text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-[#C6A15B]" : "text-neutral-200 hover:text-[#C6A15B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-gold px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
            >
              Book Consultation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="xl:hidden text-neutral-200 hover:text-[#C6A15B] p-2 rounded-lg transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#101010] border-t border-[#C6A15B]/20 max-h-[82vh] overflow-y-auto">
          <div className="px-5 py-6 flex flex-col gap-2">
            {siteConfig.navLinks.map((item) => {
              if ("children" in item && item.children) {
                return (
                  <div key={item.label} className="border-b border-white/10 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="w-full flex items-center justify-between py-3 text-sm font-semibold uppercase tracking-wider text-neutral-100"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C6A15B] transition-transform ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="pl-3 pb-2 flex flex-col gap-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-2 text-sm text-neutral-300 hover:text-[#C6A15B]"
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
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-semibold uppercase tracking-wider text-neutral-100 hover:text-[#C6A15B] border-b border-white/10"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-4 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn-gold w-full py-3.5 text-sm"
              >
                Book a Consultation
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl border border-[#C6A15B]/40 text-center text-sm font-semibold text-[#C6A15B] hover:bg-[#C6A15B]/10 transition-colors"
              >
                WhatsApp Advisory Desk
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
