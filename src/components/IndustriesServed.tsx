/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeartHandshake, Building2, Landmark, Home, Hotel, ShieldCheck } from 'lucide-react';
import { INDUSTRIES } from '../data';

export default function IndustriesServed() {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <HeartHandshake className="w-5 h-5 text-[#D4A373]" />;
      case 1:
        return <Building2 className="w-5 h-5 text-[#D4A373]" />;
      case 2:
        return <Home className="w-5 h-5 text-[#D4A373]" />;
      case 3:
        return <Hotel className="w-5 h-5 text-[#D4A373]" />;
      case 4:
        return <Landmark className="w-5 h-5 text-[#D4A373]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#D4A373]" />;
    }
  };

  return (
    <section id="industries" className="py-20 bg-[#FEFAE0] scroll-mt-16 border-b-2 border-[#2D3319]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
            Technical Environments
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight uppercase mt-4">
            CRITICAL ENVIRONMENTS WE SERVE
          </h2>
          <div className="w-16 h-1 bg-[#D4A373] mx-auto mt-4 mb-4" />
          <p className="font-sans text-[#2D3319]/80 text-sm sm:text-base leading-relaxed">
            Different structures demand different mechanical safety protocols. We calibrate our engineering teams to match the specific peak usage curves of your sector.
          </p>
        </div>

        {/* Industry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {INDUSTRIES.map((industry, index) => (
            <div
              key={index}
              className="bg-[#FEFAE0] border-2 border-[#2D3319] hover:bg-[#FAEDCD] p-6 rounded-none transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Icon Circle */}
                <div className="bg-[#E9EDC9]/35 border border-[#2D3319]/30 p-2.5 rounded-none w-fit text-[#D4A373] transition-colors">
                  {getIcon(index)}
                </div>

                <h3 className="font-sans font-black text-[#2D3319] text-xs sm:text-sm group-hover:text-[#D4A373] uppercase tracking-wide transition-colors leading-snug">
                  {industry.name}
                </h3>

                <p className="font-sans text-[#2D3319]/80 text-xs leading-relaxed">
                  {industry.description}
                </p>
              </div>

              {/* Uptime Standard Badge */}
              <div className="mt-6 pt-4 border-t border-[#2D3319]/20">
                <span className="font-mono text-[8px] font-bold text-[#2D3319]/60 block uppercase tracking-wider mb-1">
                  Engineering Standard
                </span>
                <span className="font-sans text-[10px] font-black text-[#2D3319] bg-[#E9EDC9]/40 border border-[#2D3319]/30 px-2 py-1.5 rounded-none block text-center uppercase tracking-wider">
                  {industry.uptimeStandard}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
