/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, ArrowRight, MessageSquare, BadgeCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onRequestInspection: () => void;
  onOpenWhatsApp: () => void;
}

export default function Hero({ onRequestInspection, onOpenWhatsApp }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden bg-[#FEFAE0] geometric-grid flex items-center border-b-2 border-[#2D3319]"
    >
      {/* Background Engineering Blueprint Overlay Grid */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2D3319" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authoritative B2B Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Top Engineering Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-3 py-1.5 bg-[#D4A373] text-[#FEFAE0] text-[10px] font-mono font-bold uppercase tracking-widest w-fit border border-[#2D3319]/20"
            >
              30+ Years Engineering Excellence
            </motion.div>

            {/* Core Taglines */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-sans font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter leading-[0.95] text-[#2D3319]"
              >
                WE KEEP <br />
                CRITICAL <br />
                BUILDINGS <br />
                <span className="text-[#D4A373]">MOVING.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-sans text-[#2D3319]/90 text-base sm:text-lg max-w-xl leading-relaxed"
              >
                Specialized lift engineering, technical maintenance, modernization, and root-cause reliability solutions for Nigeria’s most important real estate assets.
              </motion.p>
            </div>

            {/* Badges / Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2"
            >
              <div className="flex items-center space-x-2 bg-[#FAEDCD] border border-[#2D3319]/30 p-3 rounded-none">
                <div className="bg-[#2D3319] p-1.5 rounded-none text-[#FEFAE0]">
                  <BadgeCheck className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold uppercase text-[#2D3319] leading-none">30+ Years</span>
                  <span className="text-[10px] font-sans text-[#2D3319]/70">Field Engineering</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-[#E9EDC9] border border-[#2D3319]/30 p-3 rounded-none">
                <div className="bg-[#2D3319] p-1.5 rounded-none text-[#FEFAE0]">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold uppercase text-[#2D3319] leading-none">Reliability</span>
                  <span className="text-[10px] font-sans text-[#2D3319]/70">Zero Breakdown focus</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-[#CCD5AE] border border-[#2D3319]/30 p-3 rounded-none">
                <div className="bg-[#2D3319] p-1.5 rounded-none text-[#FEFAE0]">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold uppercase text-[#2D3319] leading-none">Universal</span>
                  <span className="text-[10px] font-sans text-[#2D3319]/70">Multi-Brand Competence</span>
                </div>
              </div>
            </motion.div>

            {/* Primary & Secondary Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4"
            >
              <button
                onClick={onRequestInspection}
                className="bg-[#2D3319] hover:bg-[#D4A373] text-[#FEFAE0] px-8 py-4 rounded-none font-sans text-xs uppercase tracking-widest font-bold border border-[#2D3319] transition-colors duration-300 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Request Lift Inspection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenWhatsApp}
                className="bg-[#FAEDCD] hover:bg-[#FEFAE0] text-[#2D3319] border border-[#2D3319] px-8 py-4 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-colors duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-emerald-700" />
                <span>Consult on WhatsApp</span>
              </button>
            </motion.div>

            {/* Response speed trust signal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-[#2D3319]/60 text-xs font-mono flex items-center space-x-2"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Response Standard: Emergency Mobilization Under 45 Mins in Lagos & Abuja</span>
            </motion.div>
          </div>

          {/* Right Column: High-Authority Engineering Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Main technical container */}
            <div className="bg-[#2D3319] text-[#FEFAE0] p-1.5 rounded-none border-2 border-[#2D3319] shadow-md relative overflow-hidden">
              {/* Telemetry bar */}
              <div className="bg-[#2D3319]/90 px-4 py-2 flex items-center justify-between border-b border-[#FEFAE0]/10 text-[9px] font-mono tracking-widest text-[#FAEDCD]">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-none bg-[#D4A373] inline-block animate-pulse" />
                  <span>AGORO TECHNICAL SUITE v4.8</span>
                </div>
                <div className="text-[#CCD5AE]">ACTIVE CALIBRATION</div>
              </div>

              {/* The generated high-quality asset */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2D3319]">
                <img
                  src="/src/assets/images/agoro_hero_image_1783977552953.jpg"
                  alt="Agoro Lift Systems Elevator Blueprint"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                />
                
                {/* Visual telemetry overlays */}
                <div className="absolute top-4 left-4 bg-[#2D3319]/90 px-3 py-1.5 rounded-none border border-[#FEFAE0]/10 text-[9px] font-mono text-emerald-400 flex flex-col space-y-0.5">
                  <span className="text-[#FEFAE0]/60 text-[8px] uppercase">Integrity Score</span>
                  <span className="font-bold">99.84% Optimal</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-[#2D3319]/90 px-3 py-1.5 rounded-none border border-[#D4A373]/30 text-[9px] font-mono text-stone-200 flex flex-col space-y-0.5">
                  <span className="text-[#D4A373] text-[8px] uppercase">Shaft Tension</span>
                  <span className="font-bold">14.2 kN (Calibrated)</span>
                </div>

                <div className="absolute bottom-4 left-4 bg-[#2D3319]/90 px-3 py-1.5 rounded-none border border-[#FEFAE0]/10 text-[9px] font-mono text-stone-300 flex flex-col space-y-0.5">
                  <span className="text-[#FEFAE0]/60 text-[8px] uppercase">Vibration Threshold</span>
                  <span className="font-bold">&lt; 0.05g (Standard)</span>
                </div>
              </div>

              {/* Console logs showing professional metrics */}
              <div className="bg-[#2D3319] p-4 font-mono text-[11px] text-[#FEFAE0] border-t border-[#FEFAE0]/10 space-y-2">
                <div className="flex justify-between items-center text-[#FAEDCD] border-b border-[#FEFAE0]/10 pb-1">
                  <span>PREVENTIVE SYSTEM STATUS</span>
                  <span className="text-emerald-400 font-bold">SECURED</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-[#FEFAE0]/60">DIAGNOSTICS LEVEL</span>
                    <span className="text-[#D4A373] font-bold">Root-Cause Engineering</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-[#FEFAE0]/60">COMPLIANCE CODE</span>
                    <span className="text-[#CCD5AE] font-bold">Lagos Safety (LASBCA)</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-[#FEFAE0]/60">LIFT LIFESPAN EXT</span>
                    <span className="text-[#FEFAE0] font-bold">+15 Years Avg Upgrade</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-[#FEFAE0]/60">SPARE PARTS LOGISTICS</span>
                    <span className="text-[#FEFAE0] font-bold">Direct OEM Sourced</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Behind layout decoration */}
            <div className="absolute -bottom-3 -right-3 w-full h-full bg-[#D4A373]/25 -z-10 rounded-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
