/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, MouseEvent } from 'react';
import { Menu, X, Shield, Phone } from 'lucide-react';

interface HeaderProps {
  onRequestInspection: () => void;
}

export default function Header({ onRequestInspection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Specialized', href: '#specialized' },
    { name: 'Why Agoro', href: '#why-agoro' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Industries', href: '#industries' },
    { name: 'About', href: '#about' },
    { name: 'Diagnostics', href: '#audit-tool' }
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FEFAE0]/95 backdrop-blur-md border-b-2 border-[#2D3319] py-3'
          : 'bg-[#FEFAE0]/85 backdrop-blur-sm border-b border-[#2D3319]/20 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Area */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center space-x-2 group"
          >
            <div className="bg-[#2D3319] p-2.5 rounded-none text-[#FAEDCD] group-hover:bg-[#D4A373] group-hover:text-[#FEFAE0] transition-colors duration-300 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-black tracking-tight text-xl text-[#2D3319] leading-none">
                AGORO
              </span>
              <span className="font-mono text-[9px] tracking-widest text-[#D4A373] font-bold uppercase">
                LIFT SYSTEMS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs font-bold uppercase tracking-widest text-[#2D3319]/80 hover:text-[#D4A373] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call to Action Buttons */}
          <div className="hidden md:flex items-center space-x-5">
            <a
              href="tel:+2348000000000"
              className="flex items-center space-x-1.5 text-[#2D3319]/90 hover:text-[#D4A373] font-sans text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Emergency Hotline</span>
            </a>
            <button
              onClick={onRequestInspection}
              className="bg-[#FAEDCD] text-[#2D3319] px-5 py-2.5 rounded-none border border-[#D4A373]/50 hover:bg-[#D4A373] hover:text-[#FEFAE0] hover:border-[#2D3319]/50 font-sans text-xs font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer"
            >
              Request Lift Inspection
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#2D3319] hover:text-[#D4A373] p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FEFAE0] border-b-2 border-[#2D3319] absolute top-full left-0 right-0 shadow-lg px-4 pt-4 pb-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs font-bold uppercase tracking-wider text-[#2D3319] hover:text-[#D4A373] py-2.5 border-b border-[#2D3319]/10"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:+2348000000000"
              className="flex items-center space-x-2 text-[#2D3319] hover:text-[#D4A373] font-sans text-xs font-bold uppercase py-2.5 border-b border-[#2D3319]/10"
            >
              <Phone className="w-4 h-4 text-[#D4A373]" />
              <span>Emergency Hotline</span>
            </a>
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestInspection();
                }}
                className="w-full bg-[#FAEDCD] text-[#2D3319] py-3 rounded-none font-sans font-bold text-center border border-[#D4A373]/50 text-xs uppercase tracking-widest hover:bg-[#D4A373] hover:text-[#FEFAE0] transition-colors"
              >
                Request Lift Inspection
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
