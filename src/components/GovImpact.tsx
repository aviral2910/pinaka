"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, Users, ShieldCheck } from 'lucide-react';
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import indiaTopoJson from "../data/india-states.json";

const TOP_STATS = [
  {
    id: 1,
    value: "6+",
    unit: "Crore",
    label: "MSMEs Registered",
    sublabel: "On Udyam Portal (Govt. of India)",
    icon: Building2,
    color: "from-[#101010] to-[#3A3A3A]"
  },
  {
    id: 2,
    value: "₹28+",
    unit: "Lakh Cr",
    label: "Credit Sanctioned",
    sublabel: "Under PM Mudra Yojana & Credit Schemes",
    icon: TrendingUp,
    color: "from-[#101010] to-[#C6A15B]"
  },
  {
    id: 3,
    value: "100%",
    unit: "",
    label: "Digital Process",
    sublabel: "Paperless & Transparent Filing",
    icon: ShieldCheck,
    color: "from-[#101010] to-[#3A3A3A]"
  },
  {
    id: 4,
    value: "1.5+",
    unit: "Lakh",
    label: "Startups Recognized",
    sublabel: "By DPIIT (Govt. of India)",
    icon: Users,
    color: "from-[#101010] to-[#C6A15B]"
  }
];

const MARQUEE_ITEMS = [
  "₹28+ Lakh Cr Credit Sanctioned",
  "₹7,593 Cr SRI Fund invested",
  "200+ RAMP proposals approved",
  "20.5% Women-owned MSMEs",
  "6+ Cr MSMEs on Udyam",
  "1.5+ Lakh Startups Recognized",
  "100% Digital Process"
];

const TOP_STATES = [
  { name: "Maharashtra", value: "92L+", percentage: 90 },
  { name: "Tamil Nadu", value: "48L+", percentage: 75 },
  { name: "Gujarat", value: "41L+", percentage: 65 },
  { name: "Uttar Pradesh", value: "39L+", percentage: 60 },
  { name: "Karnataka", value: "34L+", percentage: 55 },
];

const SECTORS = [
  { name: "Manufacturing", percentage: 31, offset: 69 },
  { name: "Trading", percentage: 36, offset: 64 },
  { name: "Services", percentage: 33, offset: 67 },
];

export default function GovImpact() {
  const [tooltipContent, setTooltipContent] = useState("");
  const [tooltipCity, setTooltipCity] = useState("");
  const [tooltipMSMEs, setTooltipMSMEs] = useState("");

  const handleMouseEnter = (geo: any) => {
    const stateName = geo.properties.name || geo.properties.NAME_1;
    setTooltipContent(stateName);
    
    if (stateName === "Uttar Pradesh") {
      setTooltipCity("Lucknow");
      setTooltipMSMEs("39.0 L");
    } else if (stateName === "Gujarat") {
      setTooltipCity("Ahmedabad");
      setTooltipMSMEs("41.0 L");
    } else if (stateName === "Maharashtra") {
      setTooltipCity("Mumbai");
      setTooltipMSMEs("92.0 L");
    } else {
      setTooltipCity("Capital City");
      setTooltipMSMEs((Math.random() * 20 + 10).toFixed(1) + " L");
    }
  };

  const handleMouseLeave = () => {
    setTooltipContent("");
  };

  return (
    <section id="gov-impact" className="py-24 bg-[#F4F1EA] relative overflow-hidden border-t border-[#101010]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101010]/8 border border-[#101010]/15 text-[#101010] text-sm font-semibold mb-6 uppercase tracking-wider"
          >
            Gov Impact
          </motion.div>
          <motion.h2 
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-[#101010] mb-6"
          >
            Driving MSME Success <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#101010] via-[#242424] to-[#C6A15B]">Across India</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600"
          >
            Supporting businesses across India&apos;s rapidly expanding MSME, credit, and startup ecosystem through expert advisory and registration support.
          </motion.p>
        </div>

        {/* The 4 Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {TOP_STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-[#101010]/10 hover:border-[#C6A15B]/50 shadow-xs hover:shadow-md transition-all group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="bg-[#101010] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <stat.icon className="h-6 w-6 text-[#DFC285]" />
                </div>
                <div className="mb-2">
                  <span className={`text-4xl sm:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r ${stat.color}`}>
                    {stat.value}
                  </span>
                  <span className="text-xl font-bold text-slate-700 ml-1">
                    {stat.unit}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#101010] mb-1">{stat.label}</h3>
                <p className="text-slate-500 text-sm">{stat.sublabel}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map & Data Viz Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Left Column: Map */}
          <motion.div 
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-6 border border-[#101010]/12 shadow-sm relative flex flex-col h-[600px]"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#C6A15B]"></div>
              <h3 className="text-xl font-bold text-[#101010]">Pan-India Presence</h3>
            </div>

            <div className="flex-1 relative w-full h-full flex items-center justify-center">
              <ComposableMap
                projection="geoMercator"
                projectionConfig={{
                  scale: 1000,
                  center: [82.8, 22.0]
                }}
                className="w-full h-full focus:outline-none"
              >
                <Geographies geography={indiaTopoJson as any}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        onMouseEnter={() => handleMouseEnter(geo)}
                        onMouseLeave={handleMouseLeave}
                        className="fill-[#EAE5D9] stroke-[#101010] stroke-[0.75] hover:fill-[#C6A15B] hover:stroke-[#101010] active:fill-[#B08B45] focus:outline-none cursor-pointer transition-colors duration-200"
                      />
                    ))
                  }
                </Geographies>
              </ComposableMap>
              
              {/* Tooltip */}
              {tooltipContent && (
                <div className="absolute top-4 left-4 bg-[#101010] border border-[#C6A15B]/40 rounded-xl p-4 shadow-xl pointer-events-none z-10 min-w-[160px]">
                  <h4 className="text-white font-bold text-lg mb-1">{tooltipContent}</h4>
                  <p className="text-[#DFC285] text-sm font-medium">City: {tooltipCity}</p>
                  <p className="text-neutral-300 text-sm">MSMEs: {tooltipMSMEs}</p>
                </div>
              )}
            </div>

            {/* Bottom Info Cards */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-[#F4F1EA] p-4 rounded-2xl border border-[#101010]/10">
                <p className="text-slate-500 text-sm mb-1">Active States</p>
                <p className="text-[#101010] text-xl font-black">28/36</p>
              </div>
              <div className="bg-[#F4F1EA] p-4 rounded-2xl border border-[#101010]/10">
                <p className="text-slate-500 text-sm mb-1">Top Region</p>
                <p className="text-[#101010] text-xl font-black">West India</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Stats */}
          <div className="flex flex-col gap-8">
            
            {/* Top MSME States */}
            <motion.div 
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#101010]/12 shadow-sm flex-1"
            >
              <div className="flex items-center gap-2 mb-8">
                <svg className="w-5 h-5 text-[#C6A15B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h3 className="text-xl font-bold text-[#101010]">Top MSME States</h3>
              </div>

              <div className="space-y-6">
                {TOP_STATES.map((state, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-700 font-semibold">{state.name}</span>
                      <span className="text-[#101010] font-bold">{state.value}</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#EAE5D9] rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${state.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-[#101010] via-[#242424] to-[#C6A15B] rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Sector Distribution */}
            <motion.div 
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#101010]/12 shadow-sm flex-1"
            >
              <div className="flex items-center gap-2 mb-8">
                <svg className="w-5 h-5 text-[#C6A15B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <h3 className="text-xl font-bold text-[#101010]">Sector Distribution</h3>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {SECTORS.map((sector, index) => (
                  <div key={index} className="flex flex-col items-center justify-center">
                    <div className="relative w-24 h-24 mb-4">
                      {/* Background circle */}
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-[#EAE5D9]"
                          strokeWidth="3"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        {/* Progress circle */}
                        <motion.path
                          className="text-[#101010]"
                          strokeWidth="3"
                          strokeDasharray="100, 100"
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          initial={{ strokeDashoffset: 100 }}
                          whileInView={{ strokeDashoffset: sector.offset }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.3 }}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[#101010] font-bold">{sector.percentage}%</span>
                      </div>
                    </div>
                    <span className="text-slate-600 text-xs sm:text-sm font-semibold">{sector.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
        
        {/* Marquee Banner */}
        <div className="mt-12 overflow-hidden flex whitespace-nowrap relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#F4F1EA] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#F4F1EA] to-transparent z-10"></div>
          
          <div className="flex animate-marquee gap-6 py-2">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
              <div 
                key={index} 
                className="inline-flex items-center px-6 py-3 bg-white border border-[#101010]/15 rounded-full text-[#101010] text-sm sm:text-base font-semibold shadow-xs hover:border-[#C6A15B] transition-colors"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
