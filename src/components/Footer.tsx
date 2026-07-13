/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Mail, Phone, MapPin, ChevronUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#2D3319] text-[#FEFAE0]/80 border-t-2 border-[#2D3319] pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FEFAE0]/20">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-[#CCD5AE] p-1.5 rounded-none text-[#2D3319] flex items-center justify-center border border-[#2D3319]/20">
                <Shield className="w-5 h-5 text-[#2D3319]" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-black text-lg text-[#FEFAE0] tracking-wider uppercase leading-none">
                  AGORO
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[#FAEDCD] font-bold">
                  LIFT SYSTEMS
                </span>
              </div>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#FEFAE0]/80 leading-relaxed max-w-sm">
              30+ years of vertical transportation excellence. Specialized in lift reliability, preventive maintenance, modernization, and safety compliance for high-occupancy corporate, medical, and premium residential assets across Nigeria.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#FEFAE0]">
              Technical Areas
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#services" className="hover:text-[#FAEDCD] transition-colors">Scheduled Care</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FAEDCD] transition-colors">Emergency Intervention</a>
              </li>
              <li>
                <a href="#specialized" className="hover:text-[#FAEDCD] transition-colors">System Modernization</a>
              </li>
              <li>
                <a href="#specialized" className="hover:text-[#FAEDCD] transition-colors">High-Rise Transit</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Resources */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#FEFAE0]">
              Corporate Desk
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#why-agoro" className="hover:text-[#FAEDCD] transition-colors">Why Agoro</a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-[#FAEDCD] transition-colors">Case Studies</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FAEDCD] transition-colors">About our Team</a>
              </li>
              <li>
                <a href="#audit-tool" className="hover:text-[#FAEDCD] transition-colors">Interactive Audit</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Nigeria Locations & Operations */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#FEFAE0]">
              Operating Centers
            </h4>
            <div className="space-y-3 text-xs text-[#FEFAE0]/70">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#FAEDCD] shrink-0 mt-0.5" />
                <span>
                  <strong>Lagos HQ:</strong> 12 Marina Road, Lagos Island, Lagos State, Nigeria.
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#FAEDCD] shrink-0 mt-0.5" />
                <span>
                  <strong>Abuja Center:</strong> Suite 4B, Aminu Kano Crescent, Wuse II, FCT, Nigeria.
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#FAEDCD]" />
                <span>+234 (0) 800-AGORO-LIFTS</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#FAEDCD]" />
                <span>desk@agorolifts.ng</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Footer */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#FEFAE0]/50 font-sans space-y-4 sm:space-y-0">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} Agoro Lift Systems. All rights reserved.</p>
            <p className="text-[#FEFAE0]/40">
              Licensed mechanical elevator engineering company, conforming to safety standards EN 81-20/50.
            </p>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={handleScrollToTop}
            className="bg-[#D4A373] hover:bg-[#FAEDCD] text-[#FEFAE0] hover:text-[#2D3319] p-2.5 rounded-none border-2 border-[#2D3319] transition-all cursor-pointer flex items-center space-x-1"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-4 h-4" />
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest">Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
