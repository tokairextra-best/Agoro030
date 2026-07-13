/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowDown, Check, Info, MapPin, Building2, TrendingUp } from 'lucide-react';
import { CASE_STUDIES } from '../data';

export default function CaseStudies() {
  const [activeTab, setActiveTab] = useState(0);

  const activeCase = CASE_STUDIES[activeTab];

  return (
    <section id="case-studies" className="py-20 bg-[#FEFAE0]/60 border-t-2 border-b-2 border-[#2D3319] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
            Engineering Evidence
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight uppercase mt-4">
            PROVEN CASE STUDIES
          </h2>
          <div className="w-16 h-1 bg-[#D4A373] mx-auto mt-4 mb-4" />
          <p className="font-sans text-[#2D3319]/80 text-sm sm:text-base leading-relaxed">
            Real-world results delivered to facilities managers across Nigeria. Explore how we diagnose complex mechanical failures and execute clean engineering restorations.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-3 mb-12">
          {CASE_STUDIES.map((cs, index) => (
            <button
              key={cs.id}
              onClick={() => setActiveTab(index)}
              className={`px-5 py-3.5 rounded-none font-sans text-xs uppercase tracking-widest font-black border-2 transition-all cursor-pointer ${
                activeTab === index
                  ? 'bg-[#2D3319] text-[#FEFAE0] border-[#2D3319] shadow-sm scale-102'
                  : 'bg-[#FEFAE0] text-[#2D3319] border-[#2D3319] hover:bg-[#FAEDCD]'
              }`}
            >
              {cs.title}
            </button>
          ))}
        </div>

        {/* Selected Case Study Detail Card */}
        <div className="bg-[#FEFAE0] border-2 border-[#2D3319] rounded-none p-6 sm:p-10 transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Case Metadata & Major Metrics */}
            <div className="lg:col-span-4 space-y-6 lg:border-r-2 lg:border-[#2D3319]/20 lg:pr-8">
              <div className="space-y-3">
                <span className="font-mono text-[9px] font-black text-[#FEFAE0] bg-[#D4A373] px-2 py-1.5 rounded-none border border-[#2D3319]/20 uppercase block w-fit">
                  {activeCase.industry}
                </span>
                <h3 className="font-sans font-black text-xl sm:text-2xl text-[#2D3319] uppercase tracking-wide leading-tight">
                  {activeCase.title}
                </h3>
                <p className="font-sans text-[#2D3319]/70 text-xs sm:text-sm flex items-center space-x-1.5 italic">
                  <MapPin className="w-4 h-4 text-[#D4A373]" />
                  <span>{activeCase.location} | {activeCase.subtitle}</span>
                </p>
              </div>

              {/* Stats Highlights */}
              <div className="space-y-4 pt-4 border-t-2 border-[#2D3319]/20">
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#2D3319]/60 font-bold">
                  Operational Results Achieved:
                </p>

                <div className="bg-[#FAEDCD]/50 border-2 border-[#2D3319] p-4 rounded-none flex items-center space-x-4">
                  <div className="bg-[#FEFAE0] p-2 rounded-none border border-[#2D3319]/20 text-[#2D3319]">
                    <TrendingUp className="w-5 h-5 text-[#D4A373]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-sans text-[#2D3319]/60 block uppercase font-black leading-none">Reliability Score</span>
                    <span className="text-base sm:text-lg font-mono font-black text-[#2D3319]">
                      {activeCase.performanceGain}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#FAEDCD] border-2 border-[#2D3319] p-3 rounded-none">
                    <span className="text-[9px] font-sans text-[#2D3319]/60 block uppercase font-black">Prior Downtime</span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-red-700 line-through">
                      {activeCase.downtimeBefore}
                    </span>
                  </div>
                  <div className="bg-[#E9EDC9] border-2 border-[#2D3319] p-3 rounded-none">
                    <span className="text-[9px] font-sans text-[#2D3319]/60 block uppercase font-black">Post Uptime</span>
                    <span className="text-xs sm:text-sm font-mono font-black text-emerald-800">
                      {activeCase.downtimeAfter}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: The Problem -> Solution -> Result B2B flow */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div className="space-y-8">
                {/* 1. Problem */}
                <div className="relative pl-6 border-l-2 border-[#2D3319]/30">
                  <div className="absolute -left-[9.5px] top-0.5 bg-[#FEFAE0] border-2 border-[#2D3319] w-4.5 h-4.5 rounded-none flex items-center justify-center text-[10px] font-black text-[#2D3319] font-mono">
                    P
                  </div>
                  <h4 className="font-sans font-black text-[#2D3319] text-xs sm:text-sm uppercase tracking-wider mb-2">
                    1. The Problem (Initial Technical Failure)
                  </h4>
                  <p className="font-sans text-[#2D3319]/80 text-sm leading-relaxed">
                    {activeCase.problem}
                  </p>
                </div>

                {/* Vertical visual flow arrow */}
                <div className="flex justify-start pl-6 my-2">
                  <div className="bg-[#FAEDCD] border border-[#2D3319]/30 p-1 rounded-none text-[#D4A373]">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </div>

                {/* 2. Engineering Solution */}
                <div className="relative pl-6 border-l-2 border-[#D4A373]">
                  <div className="absolute -left-[9.5px] top-0.5 bg-[#FAEDCD] border-2 border-[#2D3319] w-4.5 h-4.5 rounded-none flex items-center justify-center text-[10px] font-black text-[#2D3319] font-mono">
                    S
                  </div>
                  <h4 className="font-sans font-black text-[#2D3319] text-xs sm:text-sm uppercase tracking-wider mb-2">
                    2. The Engineering Solution (Diagnostics & Repair)
                  </h4>
                  <p className="font-sans text-[#2D3319]/80 text-sm leading-relaxed">
                    {activeCase.solution}
                  </p>
                </div>

                {/* Vertical visual flow arrow */}
                <div className="flex justify-start pl-6 my-2">
                  <div className="bg-[#FAEDCD] border border-[#2D3319]/30 p-1 rounded-none text-[#D4A373]">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </div>

                {/* 3. Result */}
                <div className="relative pl-6 border-l-2 border-[#2D3319]">
                  <div className="absolute -left-[9.5px] top-0.5 bg-[#E9EDC9] border-2 border-[#2D3319] w-4.5 h-4.5 rounded-none flex items-center justify-center text-[10px] font-black text-emerald-800 font-mono">
                    R
                  </div>
                  <h4 className="font-sans font-black text-[#2D3319] text-xs sm:text-sm uppercase tracking-wider mb-2">
                    3. The Result (Asset Protection & Verification)
                  </h4>
                  <p className="font-sans text-[#2D3319]/80 text-sm leading-relaxed">
                    {activeCase.result}
                  </p>
                </div>
              </div>

              {/* Verified Trust Statement */}
              <div className="mt-8 bg-[#FAEDCD]/50 border-2 border-[#2D3319] p-4 rounded-none flex items-center space-x-3 text-[#2D3319] text-xs font-sans">
                <Info className="w-4 h-4 text-[#D4A373] shrink-0" />
                <span className="text-[#2D3319]/80 italic">
                  This study represents real engineering work completed in Nigeria. The performance metrics have been verified by onsite operations departments.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
