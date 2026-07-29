import React, { useState, useEffect } from 'react';
import { Zap, Clock } from 'lucide-react';

interface CountdownTimerProps {
  className?: string;
  variant?: 'card' | 'compact' | 'hero';
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  className = '',
  variant = 'hero',
}) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 14,
    minutes: 35,
    seconds: 20,
  });

  useEffect(() => {
    const STORAGE_KEY = 'aviation_webinar_countdown_target';
    let targetTime: number;

    const savedTarget = localStorage.getItem(STORAGE_KEY);
    const now = Date.now();

    if (savedTarget && !isNaN(Number(savedTarget)) && Number(savedTarget) > now) {
      targetTime = Number(savedTarget);
    } else {
      // Set target to ~14 hours 35 mins from now
      targetTime = now + (14 * 3600 + 35 * 60 + 20) * 1000;
      localStorage.setItem(STORAGE_KEY, targetTime.toString());
    }

    const updateTimer = () => {
      const current = Date.now();
      let diff = Math.floor((targetTime - current) / 1000);

      if (diff <= 0) {
        // Roll over to 12 hours if hit zero
        targetTime = current + 12 * 3600 * 1000;
        localStorage.setItem(STORAGE_KEY, targetTime.toString());
        diff = 12 * 3600;
      }

      const hours = Math.floor(diff / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;

      setTimeLeft({ hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  const format = (num: number) => String(num).padStart(2, '0');

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200/90 px-2.5 py-1 rounded-lg text-amber-900 text-xs font-bold ${className}`}>
        <Clock className="w-3.5 h-3.5 text-amber-600 animate-spin" style={{ animationDuration: '6s' }} />
        <span>Closes in:</span>
        <span className="font-mono text-amber-950 font-black">
          {format(timeLeft.hours)}h {format(timeLeft.minutes)}m {format(timeLeft.seconds)}s
        </span>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-r from-amber-500/10 via-amber-500/15 to-orange-500/10 border border-amber-300/90 rounded-2xl p-2.5 sm:p-3.5 shadow-xs ${className}`}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-700 shrink-0">
            <Zap className="w-4 h-4 text-amber-600 fill-amber-500 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs sm:text-sm font-extrabold text-amber-950">
              <span>Next Batch Starts In:</span>
            </div>
            <p className="text-[10px] sm:text-xs text-amber-800 font-medium">
              Limited seats remaining for ₹99 spot
            </p>
          </div>
        </div>

        {/* Digits Container */}
        <div className="flex items-center gap-1 sm:gap-1.5 text-slate-900 font-mono font-black">
          <div className="flex flex-col items-center bg-white border border-amber-200/90 shadow-2xs rounded-xl px-2.5 py-1 min-w-[42px] sm:min-w-[48px]">
            <span className="text-base sm:text-lg leading-tight text-amber-950">{format(timeLeft.hours)}</span>
            <span className="text-[8px] sm:text-[9px] font-sans font-bold text-amber-700 tracking-wider uppercase">Hours</span>
          </div>
          <span className="text-amber-600 font-bold text-base sm:text-lg -mt-1">:</span>
          <div className="flex flex-col items-center bg-white border border-amber-200/90 shadow-2xs rounded-xl px-2.5 py-1 min-w-[42px] sm:min-w-[48px]">
            <span className="text-base sm:text-lg leading-tight text-amber-950">{format(timeLeft.minutes)}</span>
            <span className="text-[8px] sm:text-[9px] font-sans font-bold text-amber-700 tracking-wider uppercase">Mins</span>
          </div>
          <span className="text-amber-600 font-bold text-base sm:text-lg -mt-1">:</span>
          <div className="flex flex-col items-center bg-white border border-amber-200/90 shadow-2xs rounded-xl px-2.5 py-1 min-w-[42px] sm:min-w-[48px]">
            <span className="text-base sm:text-lg leading-tight text-amber-600">{format(timeLeft.seconds)}</span>
            <span className="text-[8px] sm:text-[9px] font-sans font-bold text-amber-700 tracking-wider uppercase">Secs</span>
          </div>
        </div>
      </div>
    </div>
  );
};
