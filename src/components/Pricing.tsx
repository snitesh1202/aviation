import React from 'react';
import { HERO_CONTENT } from '../data/landingData';
import { CheckCircle2, ShieldCheck, Flame, Lock, ArrowRight, Sparkles, Clock } from 'lucide-react';

interface PricingProps {
  onRegisterClick: () => void;
  seatsLeft: number;
}

export const Pricing: React.FC<PricingProps> = ({ onRegisterClick, seatsLeft }) => {
  return (
    <section id="pricing-section" className="py-8 sm:py-24 bg-gradient-to-b from-slate-50 via-sky-50/50 to-slate-100">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-12">
          <span className="inline-block text-[#0284C7] font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-sky-100/80 px-3 py-1 rounded-full border border-sky-200 mb-2 sm:mb-3">
            Affordable Investment
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Transparent & Unbeatable Pricing
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-600">
            Start your journey today with full access to the live session and all career resources.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-xl mx-auto bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 shadow-2xl border-2 border-[#0284C7] relative overflow-hidden">
          
          {/* Discount Pill Top Banner */}
          <div className="bg-[#0F2C59] text-white text-[10px] sm:text-xs font-extrabold text-center py-2 px-3 -mx-4 sm:-mx-10 -mt-4 sm:-mt-10 mb-6 flex items-center justify-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>SPECIAL OFFER: 90% DISCOUNT FOR THIS BATCH ONLY</span>
          </div>

          <div className="text-center space-y-3 pb-6 border-b border-slate-200/80">
            <h3 className="text-2xl font-black text-slate-900">
              Career Roadmap Webinar
            </h3>
            <p className="text-slate-500 text-sm">
              Live 2-Hour Interactive Aviation Masterclass
            </p>

            <div className="pt-2 flex items-baseline justify-center gap-3">
              <span className="text-5xl font-black text-[#0F2C59]">₹99</span>
              <span className="text-xl text-slate-400 line-through font-semibold">₹999</span>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-2.5 py-1 rounded-full">
                SAVE ₹900
              </span>
            </div>
            <p className="text-xs text-slate-500">One-time payment • No recurring fees</p>
          </div>

          {/* Features Checklist */}
          <div className="py-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Everything Included in ₹99:
            </span>

            <ul className="space-y-3 text-slate-800 text-sm sm:text-base font-medium">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span><strong>2 Hours Live Training</strong> on Zoom / Meet</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span><strong>Career Roadmap PDF</strong> (Cabin Crew & Ground Staff)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span><strong>Live Q&A Session</strong> with Aviation Mentors</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span><strong>PDF Resources</strong> & Career Planning Checklist</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span><strong>Certificate of Participation</strong> included</span>
              </li>
            </ul>
          </div>

          {/* Seats Progress Bar */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 mb-6 space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Batch Seats Status</span>
              <span className="text-amber-700 font-extrabold">{seatsLeft} Seats Remaining</span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-red-500 rounded-full transition-all duration-500"
                style={{ width: `${100 - (seatsLeft / 100) * 100}%` }}
              ></div>
            </div>
            <div className="text-[11px] text-slate-500 flex items-center justify-between">
              <span>86 Seats Filled</span>
              <span className="text-emerald-700 font-semibold">Batch Filling Fast</span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            id="pricing-book-seat-btn"
            onClick={onRegisterClick}
            className="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-extrabold text-lg py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-3 animate-cta-pulse"
          >
            <span>Book Your Seat Now — ₹99</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Guarantees */}
          <div className="mt-6 flex items-center justify-center gap-4 text-slate-500 text-xs text-center border-t border-slate-100 pt-4">
            <div className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>256-bit Secure Pay</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Instant Pass Delivery</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
