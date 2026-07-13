/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, CheckCircle2, Shield, AlertCircle } from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import SpecializedSolutions from './components/SpecializedSolutions';
import WhyAgoro from './components/WhyAgoro';
import CaseStudies from './components/CaseStudies';
import IndustriesServed from './components/IndustriesServed';
import AboutAgoro from './components/AboutAgoro';
import ContactSection from './components/ContactSection';
import StickyWhatsApp from './components/StickyWhatsApp';
import Footer from './components/Footer';

export default function App() {
  // Global States to synchronize CTAs to the Booking Form
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string>('');
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<string>('');

  // WhatsApp Simulation Modal State
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [whatsAppMessage, setWhatsAppMessage] = useState('');
  const [whatsAppHistory, setWhatsAppHistory] = useState<Array<{ sender: 'user' | 'agent'; text: string; time: string }>>([
    {
      sender: 'agent',
      text: 'Good day! Thank you for contacting Agoro Lift Systems Nigeria. I am Engr. Kola Alabi, Lead Support Engineer.',
      time: 'Just now'
    },
    {
      sender: 'agent',
      text: 'How can I assist you with your building’s lift engineering, scheduled maintenance, or modernization project today?',
      time: 'Just now'
    }
  ]);
  const [chatSubmitted, setChatSubmitted] = useState(false);

  // Smooth scroll handler to scroll down to ContactSection
  const scrollToContact = (serviceTitle?: string, category?: string) => {
    if (serviceTitle) {
      setSelectedServiceTitle(serviceTitle);
    }
    if (category) {
      setSelectedServiceCategory(category);
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Trigger WhatsApp Simulated Modal
  const openWhatsAppSim = (initialText?: string) => {
    if (initialText) {
      setWhatsAppMessage(initialText);
    }
    setIsWhatsAppOpen(true);
  };

  const handleSendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!whatsAppMessage.trim()) return;

    const userMsg = whatsAppMessage;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Append user message
    setWhatsAppHistory((prev) => [
      ...prev,
      { sender: 'user', text: userMsg, time: timeString }
    ]);
    setWhatsAppMessage('');

    // Simulate Agent Reply
    setTimeout(() => {
      setWhatsAppHistory((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: 'Thank you for these details. Your enquiry has been locked into our dispatch calendar. A registered field officer is compiling a response. For security confirmation, we will ring you shortly.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setChatSubmitted(true);
    }, 1200);
  };

  return (
    <div className="bg-[#FEFAE0] min-h-screen text-stone-900 relative">
      {/* Sticky header containing navigation */}
      <Header onRequestInspection={() => scrollToContact('General Safety Lift Audit', 'routine')} />

      {/* Main sections */}
      <main className="relative">
        <Hero
          onRequestInspection={() => scrollToContact('General Safety Lift Audit', 'routine')}
          onOpenWhatsApp={() => openWhatsAppSim('Hi Agoro, I would like to consult on our high-rise lift maintenance contract.')}
        />

        <Stats />

        <Services
          onSelectService={(title, cat) => scrollToContact(title, cat)}
        />

        <SpecializedSolutions
          onOpenConsultation={(solName) => {
            scrollToContact(`Specialized Solution: ${solName}`, 'modernization');
          }}
        />

        <WhyAgoro />

        <CaseStudies />

        <IndustriesServed />

        <AboutAgoro />

        {/* Dynamic booking form and risk calculator suite */}
        <ContactSection
          initialServiceCategory={selectedServiceCategory}
          initialServiceTitle={selectedServiceTitle}
        />
      </main>

      {/* Comprehensive corporate footer */}
      <Footer />

      {/* Fixed Sticky WhatsApp Trigger Widget */}
      <StickyWhatsApp
        onOpenWhatsApp={() => openWhatsAppSim('Hi Agoro Lift Systems, we would like to schedule an urgent elevator audit.')}
      />

      {/* Interactive WhatsApp Simulation Chat Drawer / Overlay */}
      <AnimatePresence>
        {isWhatsAppOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#FEFAE0] w-full max-w-md rounded-none overflow-hidden shadow-2xl border-2 border-[#2D3319] flex flex-col h-[520px]"
            >
              {/* WhatsApp Header styled with Sage Green & Bronze */}
              <div className="bg-[#CCD5AE] px-4 py-3 flex items-center justify-between border-b-2 border-[#2D3319]">
                <div className="flex items-center space-x-3">
                  <div className="bg-[#2D3319] text-[#FEFAE0] p-2 rounded-none border border-[#2D3319]/20 relative">
                    <MessageSquare className="w-5 h-5" />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-none border border-[#2D3319]" />
                  </div>
                  <div>
                    <h3 className="font-sans font-black text-[#2D3319] text-sm leading-tight uppercase tracking-wider">
                      Engr. Kola Alabi
                    </h3>
                    <span className="text-[10px] font-mono text-[#2D3319]/70 font-bold block uppercase leading-none mt-0.5">
                      Lead Diagnostics Officer (Online)
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsWhatsAppOpen(false);
                    setChatSubmitted(false);
                  }}
                  className="text-[#2D3319] hover:text-[#D4A373] p-1 rounded-none hover:bg-[#FEFAE0]/30"
                  aria-label="Close Chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Security Advisory Badge */}
              <div className="bg-[#FAEDCD] border-b-2 border-[#2D3319] px-4 py-2 flex items-center space-x-1.5 text-[9px] text-[#2D3319] font-mono font-bold uppercase tracking-wider">
                <Shield className="w-3.5 h-3.5 text-[#D4A373]" />
                <span>AGORO PRIVATE SLA CALENDAR | SECURE CONNECTION</span>
              </div>

              {/* Chat Message Window */}
              <div className="flex-grow p-4 overflow-y-auto space-y-3 bg-[#FEFAE0]/30 font-sans text-xs">
                {whatsAppHistory.map((chat, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col max-w-[80%] ${
                      chat.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                    }`}
                  >
                    <div
                      className={`p-3 rounded-none leading-relaxed ${
                        chat.sender === 'user'
                          ? 'bg-[#D4A373] text-[#FEFAE0] border border-[#2D3319]/20 shadow-xs'
                          : 'bg-[#FEFAE0] border-2 border-[#2D3319] text-[#2D3319] shadow-xs'
                      }`}
                    >
                      {chat.text}
                    </div>
                    <span className="text-[9px] text-[#2D3319]/60 font-mono mt-1">{chat.time}</span>
                  </div>
                ))}
              </div>

              {/* Chat Input Bar */}
              <form onSubmit={handleSendWhatsApp} className="p-3 border-t-2 border-[#2D3319] bg-[#FAEDCD] flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Type your lift specs or queries..."
                  value={whatsAppMessage}
                  onChange={(e) => setWhatsAppMessage(e.target.value)}
                  className="flex-grow bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none text-xs sm:text-sm text-[#2D3319] placeholder-[#2D3319]/50 focus:outline-none focus:bg-[#FEFAE0]"
                />
                <button
                  type="submit"
                  className="bg-[#D4A373] hover:bg-[#2D3319] text-[#FEFAE0] p-2.5 rounded-none border-2 border-[#2D3319] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Action notice once chat has reply */}
              {chatSubmitted && (
                <div className="bg-[#E9EDC9] p-2 border-t-2 border-[#2D3319] flex items-center justify-center space-x-1.5 text-[10px] text-[#2D3319] font-sans font-black uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Verified: Secure SLA protocol active. Feel free to close chat.</span>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
