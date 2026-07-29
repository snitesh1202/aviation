import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Flame, Plane } from 'lucide-react';

interface FinalCTAProps {
  onRegisterClick: () => void;
  seatsLeft: number;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onRegisterClick, seatsLeft }) => {
  return (
    <section className="relative py-10 sm:py-20 bg-gradient-to-br from-[#0F2C59] via-[#1E3A8A] to-[#0284C7] text-white overflow-hidden">
      {/* Background Graphic Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-8">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 text-[11px] sm:text-sm font-bold text-amber-300">
          <Plane className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Live 2-Hour Aviation Roadmap Masterclass
        </div>

        {/* Main Headline */}
        <h2 className="text-2xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-snug sm:leading-tight">
          Your Dream Aviation Career Starts Here
        </h2>

        {/* Subheadline */}
        <p className="text-slate-200 text-xs sm:text-xl max-w-2xl mx-auto font-normal leading-relaxed">
          Join hundreds of aspiring aviation professionals and get a clear roadmap to your future.
        </p>

        {/* Price Callout */}
        <div className="inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-md px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl border border-white/20">
          <span className="text-slate-300 text-xs sm:text-sm font-medium">Webinar Fee:</span>
          <span className="text-2xl sm:text-3xl font-black text-amber-400">Only ₹99</span>
          <span className="text-xs text-slate-300 line-through">₹999</span>
        </div>

        {/* Big CTA Button */}
        <div className="pt-1">
          <button
            id="final-cta-register-btn"
            onClick={onRegisterClick}
            className="inline-flex items-center justify-center gap-2.5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold text-base sm:text-xl px-6 py-3.5 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-amber-500/20 transition-all transform hover:-translate-y-1 cursor-pointer w-full sm:w-auto animate-amber-cta-pulse"
          >
            <span>Register Now for ₹99</span>
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Urgency warning */}
        <div className="text-xs sm:text-sm text-sky-200 flex items-center justify-center gap-2 pt-2">
          <Flame className="w-4 h-4 text-amber-300 fill-amber-300 animate-pulse" />
          <span>Only {seatsLeft} seats left for this session • Registration closes when seats fill up!</span>
        </div>

        {/* Trust Footnote */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Satisfaction Guaranteed
          </span>
          <span>•</span>
          <span>Instant Confirmation & WhatsApp Pass</span>
          <span>•</span>
          <span>24/7 Support via Email</span>
        </div>

      </div>
    </section>
  );
};
