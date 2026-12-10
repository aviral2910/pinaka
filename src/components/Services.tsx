"use client";

import { motion } from 'framer-motion';
import { 
  Building2, 
  Landmark, 
  FileCheck2, 
  TrendingUp, 
  Laptop,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: <Landmark className="h-10 w-10" />,
    title: "Government Funding",
    description: "Assistance with MUDRA, CGTMSE, and startup-specific grants. We check eligibility, handle documentation, and process applications.",
    color: "bg-[#0D3B36]/8 text-[#0D3B36] border-[#0D3B36]/15 group-hover:bg-[#0D3B36] group-hover:text-[#E6C75A]"
  },
  {
    icon: <Building2 className="h-10 w-10" />,
    title: "Business Registration",
    description: "End-to-end support for incorporating Private Limited companies, LLPs, Partnerships, and OPCs efficiently.",
    color: "bg-[#C9A227]/12 text-[#A67C1E] border-[#C9A227]/25 group-hover:bg-[#0D3B36] group-hover:text-[#E6C75A]"
  },
  {
    icon: <FileCheck2 className="h-10 w-10" />,
    title: "Compliance & Filings",
    description: "Post-registration compliance work, GST filing, and mandatory government filings to ensure businesses remain in good standing.",
    color: "bg-[#0D3B36]/8 text-[#0D3B36] border-[#0D3B36]/15 group-hover:bg-[#0D3B36] group-hover:text-[#E6C75A]"
  },
  {
    icon: <TrendingUp className="h-10 w-10" />,
    title: "Strategic Consultancy",
    description: "Beyond registrations, we offer guidance on business strategy to help startups and MSMEs scale their operations.",
    color: "bg-[#C9A227]/12 text-[#A67C1E] border-[#C9A227]/25 group-hover:bg-[#0D3B36] group-hover:text-[#E6C75A]"
  },
  {
    icon: <Laptop className="h-10 w-10" />,
    title: "Digital Marketing",
    description: "Digital marketing services, including social media management and development of professional websites or portfolios.",
    color: "bg-[#0D3B36]/8 text-[#0D3B36] border-[#0D3B36]/15 group-hover:bg-[#0D3B36] group-hover:text-[#E6C75A]"
  }
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 bg-white border-t border-[#0D3B36]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-5xl font-black text-[#0F1F1C] mb-6">
            Our Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D3B36] via-[#14534C] to-[#C9A227]">Services</span>
          </h2>
          <p className="text-xl text-slate-600 font-medium">
            We simplify business complexities and help entrepreneurs navigate government-related processes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#FAFAF8] rounded-3xl p-8 shadow-xs hover:shadow-xl hover:shadow-[#0D3B36]/8 border border-[#0D3B36]/10 hover:border-[#C9A227]/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className={`inline-flex p-4 rounded-2xl mb-6 border transition-all duration-300 group-hover:scale-105 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#0F1F1C] mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8 text-lg leading-relaxed">{service.description}</p>
              
              <Link href="#contact" className="inline-flex items-center gap-2 text-base font-bold text-[#0D3B36] hover:text-[#B88F1E] mt-auto transition-colors">
                Know More
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
