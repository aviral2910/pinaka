"use client";

import { motion } from 'framer-motion';
import { PhoneCall, FileText, Send, Landmark } from 'lucide-react';

const steps = [
  {
    icon: <PhoneCall className="w-8 h-8" />,
    title: "Get Consultation",
    desc: "Connect with our experts to discuss your business needs and eligibility."
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Documentation",
    desc: "We help you gather and prepare all the necessary documents seamlessly."
  },
  {
    icon: <Send className="w-8 h-8" />,
    title: "Application",
    desc: "We file and follow up on your applications with the respective authorities."
  },
  {
    icon: <Landmark className="w-8 h-8" />,
    title: "Approval",
    desc: "Receive your funding, registration, or compliance certificates successfully."
  }
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-24 bg-[#FAFAF8] border-t border-[#0D3B36]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[#0F1F1C] mb-6">From Application to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D3B36] via-[#14534C] to-[#C9A227]">Approval</span></h2>
          <p className="text-xl text-slate-600">Our streamlined 4-step process ensures you get the results without the hassle.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-gradient-to-r from-[#C9A227]/0 via-[#C9A227] to-[#C9A227]/0 z-0"></div>

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white border-2 border-[#0D3B36] flex items-center justify-center text-[#0D3B36] mb-6 shadow-lg shadow-[#0D3B36]/10 ring-4 ring-[#C9A227]/15">
                {step.icon}
              </div>
              <h4 className="text-xl font-bold text-[#0F1F1C] mb-3">{step.title}</h4>
              <p className="text-slate-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
