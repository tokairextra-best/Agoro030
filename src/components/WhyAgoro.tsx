/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, X, ShieldCheck, Activity, Users, Zap, Award, BadgeAlert } from 'lucide-react';
import { WHY_AGORO } from '../data';

export default function WhyAgoro() {
  const comparisonData = [
    {
      feature: 'Diagnostic Methodology',
      agoro: 'Root-cause analysis using specialized accelerometers, power line monitors, and code testers.',
      others: 'Visual guesswork & diagnostic trial-and-error using the client’s budget.'
    },
    {
      feature: 'Technical Competence',
      agoro: 'Universal certified expertise across Otis, Schindler, Kone, Sigma, ThyssenKrupp, Orona, and more.',
      others: 'Inability to service modern microprocessor boards or proprietary manufacturer codes.'
    },
    {
      feature: 'Lifespan Approach',
      agoro: 'Precision engineering that rejuvenates existing systems, saving millions in complete replacements.',
      others: 'Aggressive sales pitches to replace whole systems due to simple card/sensor failures.'
    },
    {
      feature: 'Response SLA',
      agoro: 'Guaranteed 24/7 technical callouts under 45 minutes in key centers with dedicated dispatchers.',
      others: '24-to-48 hour wait times, leading to severe building paralysis and tenant anger.'
    }
  ];

  return (
    <section id="why-agoro" className="py-20 bg-[#FEFAE0] scroll-mt-16 border-b-2 border-[#2D3319]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
            Engineering Superiority
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight uppercase mt-4">
            EXPERTISE THAT PROTECTS YOUR INVESTMENT
          </h2>
          <div className="w-16 h-1 bg-[#D4A373] mx-auto mt-4 mb-4" />
          <p className="font-sans text-[#2D3319]/80 text-sm sm:text-base leading-relaxed">
            We do not just patch recurring faults. We apply strict mechanical and computational discipline to ensure continuous, safe, and cost-effective operations.
          </p>
        </div>

        {/* Six Main Highlights with Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {WHY_AGORO.map((point, index) => {
            // Pick a professional icon based on index
            const icons = [Award, Users, Activity, Zap, ShieldCheck, Users];
            const IconComp = icons[index] || Award;

            return (
              <div
                key={index}
                className="bg-[#FEFAE0] border-2 border-[#2D3319] p-6 rounded-none transition-all duration-300 flex flex-col space-y-4 hover:bg-[#FAEDCD]"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-[#CCD5AE] p-2.5 rounded-none border border-[#2D3319]/30 text-[#2D3319] flex items-center justify-center">
                    <IconComp className="w-5 h-5 text-[#2D3319]" />
                  </div>
                  <h3 className="font-sans font-black text-[#2D3319] text-sm sm:text-base uppercase tracking-wider">
                    {point.title}
                  </h3>
                </div>
                <p className="font-sans text-[#2D3319]/85 text-xs sm:text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Side-by-side Structural Comparison */}
        <div className="border-2 border-[#2D3319] rounded-none overflow-hidden bg-[#FEFAE0]">
          <div className="bg-[#2D3319] p-6 text-center border-b-2 border-[#2D3319]">
            <h3 className="font-sans font-black text-xl sm:text-2xl text-[#FEFAE0] uppercase tracking-wider">
              THE ENGINEERING BENCHMARK
            </h3>
            <p className="font-sans text-[#FAEDCD] text-xs sm:text-sm mt-1">
              How Agoro Lift Systems stands apart from standard elevator maintenance contractors in Nigeria
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#FAEDCD] border-b-2 border-[#2D3319] text-[#2D3319] font-mono text-[10px] tracking-widest uppercase">
                  <th className="p-4 sm:p-5 font-black">Key Operational Areas</th>
                  <th className="p-4 sm:p-5 font-black text-[#2D3319] bg-[#E9EDC9]/40 border-l border-r border-[#2D3319]/30">AGORO LIFT SYSTEMS</th>
                  <th className="p-4 sm:p-5 font-black">Standard Elevator Contractors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D3319]/20 font-sans text-xs sm:text-sm text-[#2D3319]">
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-[#E9EDC9]/20 transition-colors">
                    <td className="p-4 sm:p-5 font-black text-[#2D3319] uppercase tracking-wider text-xs">{row.feature}</td>
                    <td className="p-4 sm:p-5 bg-[#E9EDC9]/10 font-semibold border-l border-r border-[#2D3319]/30">
                      <div className="flex items-start space-x-2">
                        <Check className="w-4.5 h-4.5 text-[#D4A373] shrink-0 mt-0.5" />
                        <span className="text-[#2D3319]">{row.agoro}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5">
                      <div className="flex items-start space-x-2 text-[#2D3319]/70">
                        <X className="w-4.5 h-4.5 text-[#2D3319]/40 shrink-0 mt-0.5" />
                        <span>{row.others}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
