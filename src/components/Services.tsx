import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  FileSpreadsheet,
  Landmark,
  LineChart,
  Rocket,
} from "lucide-react";
import { SERVICE_PILLARS } from "@/data/advisoryData";

const ICONS = [Landmark, Rocket, Building2, FileSpreadsheet, FileCheck2, LineChart];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#FFFFFF] border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7B3A] mb-3">
              Our Advisory Verticals
            </p>
            <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101010] leading-tight">
              Comprehensive Business &amp; Financial Advisory Services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#101010] hover:text-[#9E7B3A] transition-colors shrink-0"
          >
            View All Services
            <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICE_PILLARS.map((service, idx) => {
            const Icon = ICONS[idx] || Landmark;
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl border border-black/10 hover:border-[#C6A15B]/60 shadow-xs hover:shadow-xl transition-all duration-300 p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#101010] text-[#C6A15B] flex items-center justify-center group-hover:bg-[#C6A15B] group-hover:text-[#101010] transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-neutral-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-black text-2xl font-bold text-[#101010] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                    {service.summary}
                  </p>

                  <ul className="space-y-2 mb-7 border-t border-black/8 pt-5">
                    {service.items.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#101010] group-hover:text-[#9E7B3A] transition-colors pt-2"
                >
                  Explore Service
                  <ArrowRight className="w-4 h-4 text-[#C6A15B] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
