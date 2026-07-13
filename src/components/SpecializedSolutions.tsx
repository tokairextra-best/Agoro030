/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cpu, TrendingUp, Home, Check } from 'lucide-react';
import { SPECIALIZED_SOLUTIONS } from '../data';

interface SpecializedProps {
  onOpenConsultation: (solutionName: string) => void;
}

export default function SpecializedSolutions({ onOpenConsultation }: SpecializedProps) {
  // Map string to icon
  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-[#D4A373]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-[#D4A373]" />;
      case 'Home':
        return <Home className="w-6 h-6 text-[#D4A373]" />;
      default:
        return <Cpu className="w-6 h-6 text-[#D4A373]" />;
    }
  };

  return (
    <section id="specialized" className="py-20 bg-[#FEFAE0]/80 border-t-2 border-b-2 border-[#2D3319] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
            Engineering Niches
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight uppercase mt-4">
            SPECIALIZED LIFT ARCHITECTURES
          </h2>
          <div className="w-16 h-1 bg-[#D4A373] mx-auto mt-4 mb-4" />
          <p className="font-sans text-[#2D3319]/80 text-base leading-relaxed">
            Every building has a unique transit pattern. We engineer customized mechanical and digital upgrade paths calibrated for specialized building needs.
          </p>
        </div>

        {/* Specialized Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {SPECIALIZED_SOLUTIONS.map((solution) => (
            <div
              key={solution.id}
              className="bg-[#FEFAE0] border-2 border-[#2D3319] p-8 rounded-none transition-all duration-300 flex flex-col justify-between h-full relative hover:bg-[#FAEDCD]"
            >
              <div>
                <div className="bg-[#E9EDC9]/35 border border-[#2D3319]/30 p-3 rounded-none w-fit mb-6 flex items-center justify-center text-[#2D3319]">
                  {getIcon(solution.iconName)}
                </div>

                <h3 className="font-sans font-black text-[#2D3319] text-lg sm:text-xl mb-3 uppercase tracking-wide leading-tight">
                  {solution.title}
                </h3>

                <p className="font-sans text-[#2D3319]/80 text-sm leading-relaxed mb-6">
                  {solution.description}
                </p>

                {/* Benefits */}
                <div className="space-y-2 mb-8 border-t-2 border-[#2D3319]/20 pt-4">
                  <p className="text-[9px] font-mono uppercase tracking-widest text-[#2D3319]/60 font-black mb-3">
                    Key Performance Metrics:
                  </p>
                  {solution.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="bg-[#CCD5AE] border border-[#2D3319]/20 p-0.5 rounded-none flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-[#2D3319]" />
                      </div>
                      <span className="font-sans text-xs font-bold text-[#2D3319]/90 uppercase tracking-wider">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenConsultation(solution.title)}
                className="w-full bg-[#2D3319] hover:bg-[#D4A373] text-[#FEFAE0] border border-[#2D3319] py-3 rounded-none font-sans text-xs sm:text-sm font-black uppercase tracking-widest transition-colors cursor-pointer"
              >
                Inquire About {solution.title}
              </button>
            </div>
          ))}
        </div>

        {/* Dynamic visual section highlighting modernization machine-level diagnostics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#FAEDCD] border-2 border-[#2D3319] p-6 md:p-10 rounded-none">
          <div className="lg:col-span-5 relative rounded-none overflow-hidden border-2 border-[#2D3319] shadow-sm">
            <img
              src="/src/assets/images/modern_control_panel_1783977571171.jpg"
              alt="Agoro Microprocessor Control Panel Modernization"
              referrerPolicy="no-referrer"
              className="w-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-1.5 bg-[#D4A373] px-2.5 py-1.5 rounded-none text-[10px] font-mono font-bold uppercase tracking-wider text-[#FEFAE0] border border-[#2D3319]/20">
              ⚡ Engineering Highlight
            </div>
            <h3 className="font-sans font-black text-2xl sm:text-3xl text-[#2D3319] uppercase tracking-wide leading-tight">
              Microprocessor-led VVVF Controller Modernization
            </h3>
            <p className="font-sans text-[#2D3319]/80 text-sm sm:text-base leading-relaxed">
              Do not replace an entire physical elevator system just because the computer control boards are obsolete. Our modernization program overlays cutting-edge digital processors on top of your existing mechanical frames, restoring <strong>flawless performance</strong>, eliminating elevator leveling issues, and cutting power costs by up to <strong>40%</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#audit-tool"
                className="bg-[#D4A373] hover:bg-[#2D3319] text-[#FEFAE0] border-2 border-[#2D3319] font-sans text-xs sm:text-sm font-black uppercase tracking-widest py-3 px-6 rounded-none text-center shadow-sm transition-all"
              >
                Analyze Obsolete Equipment Risk
              </a>
              <a
                href="#contact"
                className="bg-[#FEFAE0] hover:bg-[#FAEDCD] text-[#2D3319] border-2 border-[#2D3319] font-sans text-xs sm:text-sm font-black uppercase tracking-widest py-3 px-6 rounded-none text-center transition-all"
              >
                Speak to Modernization Specialist
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
