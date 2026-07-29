import React, { useState, useEffect } from 'react';
import { AviationLogo } from './AviationLogo';
import { ShieldCheck, Flame, Clock } from 'lucide-react';

interface HeaderProps {
  onRegisterClick: () => void;
  seatsLeft: number;
}

export const Header: React.FC<HeaderProps> = ({ onRegisterClick, seatsLeft }) => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { minutes: 15, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (val: number) => (val < 10 ? `0${val}` : `${val}`);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Urgency Top Bar */}
      <div className="bg-gradient-to-r from-[#0F2C59] via-[#1E3A8A] to-[#0284C7] text-white py-1.5 px-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-900 font-extrabold px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] animate-pulse shrink-0">
              <Flame className="w-3 h-3 text-red-600 fill-red-600" /> LIVE BATCH
            </span>
            <span className="font-semibold text-amber-300 truncate">
              Only {seatsLeft} Seats Left!
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-100 shrink-0">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-mono font-bold bg-slate-900/60 px-2 py-0.5 rounded text-[10px] sm:text-xs border border-white/20 text-amber-300">
              {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
            </span>
            <span className="hidden md:inline text-xs text-slate-300">before offer expires</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
        <a href="#" className="flex items-center gap-2 group shrink-0">
          <div className="block sm:hidden">
            <AviationLogo size="sm" />
          </div>
          <div className="hidden sm:block">
            <AviationLogo size="md" />
          </div>
        </a>

        {/* Right Nav CTA & Trust Tag */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-600 font-medium bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Official Aviation Life Orientation</span>
          </div>

          <button
            id="nav-register-btn"
            onClick={onRegisterClick}
            className="inline-flex items-center justify-center gap-1.5 bg-[#0284C7] hover:bg-[#0369A1] active:scale-95 text-white font-extrabold px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer text-xs sm:text-base whitespace-nowrap animate-cta-pulse"
          >
            <span className="sm:hidden">Register @ ₹99</span>
            <span className="hidden sm:inline">Register Now for ₹99</span>
          </button>
        </div>
      </div>
    </header>
  );
};

