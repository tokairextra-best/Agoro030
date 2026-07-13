/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, RefreshCcw, HeartHandshake, Building, Hotel, ShieldAlert, Library, GraduationCap } from 'lucide-react';

export default function Stats() {
  const statsList = [
    {
      id: 'stat-1',
      value: '30+',
      label: 'Years Experience',
      sublabel: 'Pioneering lift engineering in Nigeria',
      icon: Award
    },
    {
      id: 'stat-2',
      value: '95%',
      label: 'Contract Renewal Rate',
      sublabel: 'Unmatched B2B service trust',
      icon: RefreshCcw
    },
    {
      id: 'stat-3',
      value: '7+ Years',
      label: 'Average Client Retention',
      sublabel: 'Long-term partnership focus',
      icon: HeartHandshake
    },
    {
      id: 'stat-4',
      value: '25+',
      label: 'Active Corporate Clients',
      sublabel: 'Managing high-occupancy towers',
      icon: Building
    }
  ];

  const categories = [
    { name: 'Hospitals', icon: HeartHandshake, text: 'Critical 24/7 care patient lifts' },
    { name: 'Office Towers', icon: Building, text: 'High-speed morning-rush transit' },
    { name: 'Residential Estates', icon: Library, text: 'Safe, ultra-quiet community lifts' },
    { name: 'Hotels & Suites', icon: Hotel, text: 'Premium, seamless client comfort' },
    { name: 'Government Facilities', icon: ShieldAlert, text: 'Heavy-duty secured operations' }
  ];

  return (
    <section id="stats" className="py-16 bg-[#E9EDC9]/30 border-t border-b border-[#2D3319]/20 relative geometric-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4A373] mb-2">
            Proven Performance Metrics
          </h2>
          <p className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight">
            TRUSTED ACROSS NIGERIA
          </p>
          <div className="w-16 h-1 bg-[#D4A373] mx-auto mt-4 mb-4" />
          <p className="font-sans text-[#2D3319]/80 text-sm sm:text-base">
            Our numbers reflect over three decades of mechanical discipline, safety compliance, and direct corporate accountability.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {statsList.map((stat, i) => {
            const IconComp = stat.icon;
            return (
              <div
                key={stat.id}
                className="bg-[#FEFAE0] border-2 border-[#2D3319] p-6 rounded-none transition-colors relative overflow-hidden group hover:bg-[#FAEDCD]"
              >
                {/* Visual marker */}
                <div className="absolute top-0 left-0 w-2 h-full bg-[#D4A373] group-hover:bg-[#2D3319] transition-colors" />

                <div className="flex justify-between items-start mb-4 pl-2">
                  <span className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight leading-none">
                    {stat.value}
                  </span>
                  <div className="bg-[#2D3319] p-2 rounded-none text-[#FAEDCD] group-hover:bg-[#D4A373] group-hover:text-[#FEFAE0] transition-colors">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                <div className="pl-2">
                  <h3 className="font-sans font-bold text-[#2D3319] text-sm sm:text-base mb-1 uppercase tracking-wider">
                    {stat.label}
                  </h3>
                  <p className="font-sans text-[#2D3319]/70 text-xs sm:text-sm italic">
                    {stat.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sectors Trust Area */}
        <div className="border-t border-[#2D3319]/10 pt-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#2D3319] font-bold mb-8">
            ENGINEERING TO STATE-STANDARDS FOR LEADING INDUSTRIES:
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {categories.map((cat, i) => {
              const IconComp = cat.icon;
              return (
                <div
                  key={cat.name}
                  className="flex flex-col items-center w-full sm:w-[190px] bg-[#FEFAE0] border border-[#2D3319]/20 p-4 rounded-none hover:bg-[#FAEDCD] hover:border-[#2D3319]/50 transition-all duration-200"
                >
                  <div className="bg-[#FAEDCD] p-3 rounded-none text-[#2D3319] border border-[#2D3319]/10 mb-3">
                    <IconComp className="w-4.5 h-4.5 text-[#D4A373]" />
                  </div>
                  <span className="font-sans font-extrabold text-xs text-[#2D3319] leading-tight block mb-1 uppercase tracking-wider">
                    {cat.name}
                  </span>
                  <span className="text-[10px] font-sans text-[#2D3319]/70 block leading-tight">
                    {cat.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
