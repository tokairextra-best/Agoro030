/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, ChevronRight, Settings, AlertTriangle, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data';

interface ServicesProps {
  onSelectService: (serviceTitle: string, initialCategory: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  // Map icons based on category
  const getIcon = (category: string) => {
    switch (category) {
      case 'routine':
        return <ShieldCheck className="w-6 h-6 text-stone-800" />;
      case 'emergency':
        return <AlertTriangle className="w-6 h-6 text-amber-600" />;
      case 'modernization':
        return <Settings className="w-6 h-6 text-[#D4A373]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-stone-800" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#FEFAE0] scroll-mt-16 border-b-2 border-[#2D3319]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
            Engineering Competence
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight uppercase mt-4">
            COMPREHENSIVE LIFT ENGINEERING SERVICES
          </h2>
          <div className="w-16 h-1 bg-[#D4A373] mx-auto mt-4 mb-4" />
          <p className="font-sans text-[#2D3319]/80 text-sm sm:text-base leading-relaxed">
            We operate as your outsourced lift engineering department. From root-cause diagnostics to custom structural upgrades, our systems safeguard your building’s core mobility.
          </p>
        </div>

        {/* Dynamic Service Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#FEFAE0] border-2 border-[#2D3319] rounded-none overflow-hidden transition-all duration-300 flex flex-col h-full group hover:bg-[#FAEDCD]"
            >
              {/* Card Header Color and Icon */}
              <div className="p-6 pb-4 border-b border-[#2D3319]/20 flex items-center justify-between bg-[#E9EDC9]/30 group-hover:bg-[#E9EDC9]/55 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="bg-[#FEFAE0] p-2.5 rounded-none border border-[#2D3319]/30 flex items-center justify-center">
                    {getIcon(service.category)}
                  </div>
                  <h3 className="font-sans font-black text-[#2D3319] text-base uppercase tracking-wider leading-tight">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Service Description */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <p className="font-sans text-[#2D3319]/80 text-sm leading-relaxed mb-6 italic">
                    {service.description}
                  </p>

                  {/* Bullet Points */}
                  <ul className="space-y-3 mb-6">
                    {service.items.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#D4A373] mt-0.5 shrink-0" />
                        <span className="font-sans text-xs sm:text-sm text-[#2D3319] leading-tight">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service CTA Button */}
                <button
                  onClick={() => onSelectService(service.title, service.category)}
                  className="w-full bg-[#2D3319] hover:bg-[#D4A373] text-[#FEFAE0] py-3 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-colors duration-300 flex items-center justify-center space-x-1.5 group/btn cursor-pointer border border-[#2D3319]"
                >
                  <span>{service.ctaLabel}</span>
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Callout highlighting technical capability */}
        <div className="bg-[#FAEDCD]/50 rounded-none border-2 border-[#2D3319] p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <span className="text-[#2D3319]/60 font-mono text-[9px] tracking-widest uppercase block font-bold">
              PRESTIGE STANDARDS & RELIABILITY
            </span>
            <h3 className="font-sans font-black text-xl sm:text-2xl text-[#2D3319] uppercase leading-tight">
              Looking to upgrade or secure continuous coverage for a high-occupancy building?
            </h3>
            <p className="font-sans text-[#2D3319]/80 text-sm leading-relaxed">
              We manage vertical transport assets for banks, hospitals, ministries, and luxury residential portfolios. Our diagnostics-first system guarantees structural integrity and extends typical lift lifespan by 15+ years.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3 md:flex-col md:space-x-0 md:space-y-3">
            <a
              href="#audit-tool"
              className="bg-[#2D3319] hover:bg-[#D4A373] text-[#FEFAE0] text-center py-3.5 px-5 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-colors duration-200 block"
            >
              Run Free Diagnostics Audit
            </a>
            <a
              href="#contact"
              className="bg-[#FEFAE0] hover:bg-[#FAEDCD] text-[#2D3319] border border-[#2D3319] text-center py-3.5 px-5 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-colors duration-200 block"
            >
              Book Technical Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
