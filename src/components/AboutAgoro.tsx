/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, ShieldAlert, Cpu, HeartHandshake } from 'lucide-react';

export default function AboutAgoro() {
  const leadershipPoints = [
    {
      title: 'Engineering Leadership',
      text: 'Led by registered corporate engineers with decades of combined automation and structural expertise. We focus on diagnosing real structural root-causes.',
      icon: Cpu
    },
    {
      title: 'Safety Culture First',
      text: 'Zero tolerance for shortcut diagnostics. We implement rigorous European (EN 81) and Nigerian safety codes across all maintenance operations.',
      icon: ShieldAlert
    },
    {
      title: 'Absolute Compliance Focus',
      text: 'We help building managers secure state safety and regulatory approvals. Our diagnostic audits are fully compliant with corporate insurance requirements.',
      icon: Award
    },
    {
      title: 'Reliability Commitment',
      text: 'Our commercial philosophy is centered around lifetime asset protection. We work to postpone capital replacement costs through smart preventive interventions.',
      icon: HeartHandshake
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#FEFAE0]/60 border-t-2 border-b-2 border-[#2D3319] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Authority statement */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
              Corporate Authority
            </span>
            <h2 className="font-sans font-black text-3xl sm:text-4xl text-[#2D3319] tracking-tight uppercase leading-tight">
              AN ENGINEERING DEPARTMENT FOR YOUR BUILDING
            </h2>
            <div className="w-12 h-1 bg-[#D4A373]" />
            <p className="font-sans text-[#2D3319] text-base sm:text-lg leading-relaxed italic">
              &ldquo;With over three decades of experience, Agoro Lift Systems delivers reliable lift engineering solutions built around safety, technical excellence, and long-term performance.&rdquo;
            </p>
            <div className="border-l-4 border-[#D4A373] pl-4 py-2.5 bg-[#FAEDCD] rounded-none">
              <span className="block text-[#2D3319] font-sans font-black text-sm uppercase tracking-wide">
                Engr. T. A. Agoro, FNSE
              </span>
              <span className="block text-[#2D3319]/65 font-sans text-xs italic">
                Chief Engineering Director
              </span>
            </div>
          </div>

          {/* Right: Technical core pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {leadershipPoints.map((point, index) => {
              const IconComp = point.icon;
              return (
                <div
                  key={index}
                  className="bg-[#FEFAE0] border-2 border-[#2D3319] p-6 rounded-none transition-all duration-300 flex flex-col space-y-3 hover:bg-[#FAEDCD]"
                >
                  <div className="bg-[#E9EDC9]/35 border border-[#2D3319]/20 p-2.5 rounded-none w-fit text-[#2D3319] flex items-center justify-center">
                    <IconComp className="w-5 h-5 text-[#2D3319]" />
                  </div>
                  <h3 className="font-sans font-black text-[#2D3319] text-xs sm:text-sm uppercase tracking-wider">
                    {point.title}
                  </h3>
                  <p className="font-sans text-[#2D3319]/80 text-xs leading-relaxed">
                    {point.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
