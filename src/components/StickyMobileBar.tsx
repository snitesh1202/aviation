import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';

interface StickyMobileBarProps {
  onRegisterClick: () => void;
  seatsLeft: number;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onRegisterClick, seatsLeft }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 shadow-2xl flex items-center justify-between gap-3">
      <div className="flex flex-col">
        <span className="text-[10px] text-amber-700 font-extrabold flex items-center gap-1">
          <Flame className="w-3 h-3 text-amber-500 fill-amber-500" /> Only {seatsLeft} Seats Left
        </span>
        <span className="text-lg font-black text-slate-900 leading-tight">
          ₹99 <span className="text-xs text-slate-400 font-normal line-through">₹999</span>
        </span>
      </div>

      <button
        id="sticky-mobile-cta-btn"
        onClick={onRegisterClick}
        className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 animate-cta-pulse"
      >
        <span>Register Now</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
