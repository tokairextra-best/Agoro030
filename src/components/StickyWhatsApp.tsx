/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageSquare } from 'lucide-react';

interface StickyWhatsAppProps {
  onOpenWhatsApp: () => void;
}

export default function StickyWhatsApp({ onOpenWhatsApp }: StickyWhatsAppProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2 pointer-events-none">
      {/* Floating tag highlighting 45 min response SLA */}
      <div className="bg-[#FAEDCD] text-[#2D3319] text-[9px] font-mono font-black tracking-widest uppercase py-1.5 px-3 rounded-none shadow-md border-2 border-[#2D3319] animate-bounce pointer-events-auto">
        💬 Active SLA: Under 45 Mins
      </div>

      <button
        onClick={onOpenWhatsApp}
        className="bg-[#E9EDC9] hover:bg-[#CCD5AE] text-[#2D3319] p-4 rounded-none border-2 border-[#2D3319] shadow-md transition-all duration-300 hover:scale-105 flex items-center justify-center pointer-events-auto cursor-pointer relative group"
        aria-label="Contact Agoro Lift Systems on WhatsApp"
      >
        {/* Dynamic pinging border highlight */}
        <span className="absolute inset-0 rounded-none bg-[#CCD5AE] animate-ping opacity-30" />
        <MessageSquare className="w-6 h-6 relative z-10" />
      </button>
    </div>
  );
}
