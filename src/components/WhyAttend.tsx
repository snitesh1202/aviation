import React from 'react';
import { WHY_ATTEND_POINTS } from '../data/landingData';
import { CheckCircle2, XCircle, Clock, Lightbulb, ShieldCheck, ArrowRight } from 'lucide-react';

interface WhyAttendProps {
  onRegisterClick: () => void;
}

export const WhyAttend: React.FC<WhyAttendProps> = ({ onRegisterClick }) => {
  return (
    <section className="py-8 sm:py-20 bg-slate-50/80 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
          <span className="inline-block text-[#0284C7] font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-sky-100/80 px-3 py-1 rounded-full border border-sky-200 mb-2 sm:mb-3">
            Smart Decision Making
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Attend This Live Session?
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-600">
            Instead of spending months searching online, get a clear, actionable roadmap in just 2 hours.
          </p>
        </div>

        {/* Comparison Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-stretch">
          
          {/* Left: The Old Confusing Way */}
          <div className="lg:col-span-5 bg-white p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-red-200 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-red-600 bg-red-50 font-bold text-xs px-3 py-1 rounded-full border border-red-100">
                <XCircle className="w-4 h-4" /> Without This Webinar
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Searching Online Alone (6-12 Months Lost)
              </h3>

              <ul className="space-y-3 pt-2 text-slate-600 text-sm">
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>Confused by contradictory YouTube videos and fake institute advice</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>Paying ₹1 to ₹2 Lakhs to academies that promise unverified jobs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>Getting rejected in airline walk-in interviews due to grooming & CV flaws</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>Unclear eligibility, height, and age criteria for specific roles</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-red-600 font-semibold">
              ⚠️ High risk of losing money and wasting crucial job preparation years.
            </div>
          </div>

          {/* Right: The Aviation Life Way */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#0F2C59] via-[#1E3A8A] to-[#0284C7] text-white p-4 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-slate-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-amber-300 bg-white/10 font-bold text-xs px-3 py-1 rounded-full border border-white/20">
                <ShieldCheck className="w-4 h-4" /> With Aviation Life 2-Hour Roadmap
              </div>
              <h3 className="text-2xl font-extrabold text-white">
                Know Exactly How to Get Hired Fast
              </h3>
              <p className="text-slate-200 text-sm">
                In just 2 hours, you will know exactly:
              </p>

              <ul className="space-y-3.5 pt-1 text-slate-100 text-sm">
                {WHY_ATTEND_POINTS.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-sky-200">
                <span className="font-bold text-white block text-sm">₹99 Investment for Your Future</span>
                <span>Get complete clarity or ask questions live.</span>
              </div>
              <button
                id="why-attend-cta-btn"
                onClick={onRegisterClick}
                className="w-full sm:w-auto shrink-0 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold px-6 py-3 rounded-xl shadow-md transition-all text-sm cursor-pointer"
              >
                Book Your Seat Now — ₹99
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
