import React from 'react';
import { HERO_CONTENT } from '../data/landingData';
import { Calendar, Clock, Banknote, Star, ShieldCheck, Sparkles, CheckCircle2, Flame, ArrowRight } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

interface HeroProps {
  onRegisterClick: () => void;
  seatsLeft: number;
}

export const Hero: React.FC<HeroProps> = ({ onRegisterClick, seatsLeft }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-sky-50/40 to-white pt-5 pb-10 sm:pt-8 sm:pb-16 lg:pt-12 lg:pb-24">
      {/* Aviation Sky Pattern & Glow Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-200 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-24 w-80 h-80 bg-blue-200 rounded-full blur-3xl"></div>
        {/* Subtle Flight Route Dots */}
        <svg className="absolute w-full h-full text-sky-300/40" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="flight-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#flight-grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Copy & Value Props */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-6 text-center lg:text-left">
            
            {/* Live Trust Pill */}
            <div className="inline-flex items-center gap-1.5 bg-sky-100/80 border border-sky-200/80 rounded-full px-3 py-1 shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] sm:text-sm font-semibold text-[#0F2C59]">
                Live Interactive Webinar • No Prior Experience Required
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-[1.15]">
              Start Your Career in <span className="text-[#0284C7] underline decoration-sky-300 decoration-wavy decoration-2">Aviation</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-2xl font-bold text-[#0F2C59] tracking-tight">
              {HERO_CONTENT.subtitle}
            </p>

            {/* Description */}
            <p className="text-slate-600 text-xs sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {HERO_CONTENT.description}
            </p>

            {/* 3 Quick Webinar Badges */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-4 pt-1 max-w-xl mx-auto lg:mx-0 text-slate-800">
              <div className="bg-white border border-slate-200/80 p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xs flex flex-col items-center lg:items-start text-center lg:text-left">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] mb-0.5 sm:mb-1" />
                <span className="text-[10px] sm:text-[11px] text-slate-500 uppercase font-semibold">Format</span>
                <span className="text-[11px] sm:text-sm font-bold text-slate-900">🗓 Live</span>
              </div>
              <div className="bg-white border border-slate-200/80 p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xs flex flex-col items-center lg:items-start text-center lg:text-left">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] mb-0.5 sm:mb-1" />
                <span className="text-[10px] sm:text-[11px] text-slate-500 uppercase font-semibold">Duration</span>
                <span className="text-[11px] sm:text-sm font-bold text-slate-900">⏱ 2 Hours</span>
              </div>
              <div className="bg-white border border-emerald-200 p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xs bg-emerald-50/30 flex flex-col items-center lg:items-start text-center lg:text-left">
                <Banknote className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mb-0.5 sm:mb-1" />
                <span className="text-[10px] sm:text-[11px] text-slate-500 uppercase font-semibold">Fee</span>
                <span className="text-[11px] sm:text-sm font-bold text-emerald-700">💰 ₹99 Only</span>
              </div>
            </div>

            {/* Dynamic Webinar Countdown Timer */}
            <div className="pt-1 max-w-xl mx-auto lg:mx-0">
              <CountdownTimer variant="hero" />
            </div>

            {/* Primary Action Button & Urgency */}
            <div className="pt-1 space-y-2">
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4">
                <button
                  id="hero-register-primary-btn"
                  onClick={onRegisterClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 bg-[#0284C7] hover:bg-[#0369A1] text-white font-extrabold text-base sm:text-xl px-5 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer animate-cta-pulse"
                >
                  <span>Register Now for ₹99</span>
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <div className="text-center sm:text-left text-xs sm:text-sm text-slate-500 flex flex-row sm:flex-col gap-2 sm:gap-0 justify-center">
                  <span className="font-bold text-slate-800 line-through text-slate-400">Regular: ₹999</span>
                  <span className="text-emerald-600 font-extrabold">Save ₹900 (90% Off)</span>
                </div>
              </div>

              {/* Scarcity Indicator */}
              <div className="flex items-center justify-center lg:justify-start gap-1.5 text-xs sm:text-sm text-amber-700 font-medium">
                <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-bounce shrink-0" />
                <span>Limited Seats — <strong>Only {seatsLeft} Seats Left</strong>!</span>
              </div>
            </div>

            {/* Rating & Social Trust */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3 border-t border-slate-200/60">
              <div className="flex -space-x-2.5 overflow-hidden p-0.5">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover shadow-xs"
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
                  alt="Ananya Sharma"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover shadow-xs"
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
                  alt="Rohan Kapoor"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover shadow-xs"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                  alt="Priya Mishra"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover shadow-xs"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                  alt="Vikram Singh"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left text-xs sm:text-sm text-slate-600">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-slate-900 ml-1">4.9/5 Rating</span>
                </div>
                <p className="text-slate-500 text-xs font-medium">Joined by 5,000+ aspiring aviation students</p>
              </div>
            </div>

          </div>

          {/* Right Column: High Trust Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/90 hover:border-sky-300 transition-all">
              
              {/* Badge top right */}
              <div className="absolute -top-3 right-6 bg-[#0F2C59] text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Certified Guidance
              </div>

              {/* Card Header */}
              <div className="text-center pb-5 border-b border-slate-100 flex flex-col items-center">
                <div className="inline-block p-3 rounded-2xl bg-sky-50 text-[#0284C7] mb-3">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Webinar Ticket Summary</h3>
                <p className="text-slate-500 text-xs mt-1 mb-3">Direct Live Entry + PDF Downloads Included</p>
                <CountdownTimer variant="compact" />
              </div>

              {/* Checklist included */}
              <ul className="py-6 space-y-3.5 text-slate-700 text-sm">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">2 Hours Live Interactive Masterclass</strong>
                    <span className="text-slate-500 text-xs">Cabin Crew, Ground Staff & Airport Ops</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Complete Career Roadmap PDF</strong>
                    <span className="text-slate-500 text-xs">Instant access after registration</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Salary & Eligibility Guide</strong>
                    <span className="text-slate-500 text-xs">Clear salary expectations (₹25k - ₹90k)</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Live Mentorship & Q&A</strong>
                    <span className="text-slate-500 text-xs">Ask experts directly about interviews</span>
                  </div>
                </li>
              </ul>

              {/* Price summary block */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 mb-6 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">Total Webinar Fee</span>
                  <span className="text-2xl font-black text-slate-900">₹99 <span className="text-xs text-slate-400 font-normal line-through">₹999</span></span>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
                  100% Guaranteed Spot
                </span>
              </div>

              {/* CTA Button */}
              <button
                id="hero-card-cta-btn"
                onClick={onRegisterClick}
                className="w-full bg-[#0F2C59] hover:bg-[#1E3A8A] text-white font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer text-center text-sm sm:text-base flex items-center justify-center gap-2 animate-cta-pulse"
              >
                <span>Book Your Seat Now — ₹99</span>
              </button>

              <div className="mt-4 text-center">
                <span className="text-[11px] text-slate-400 font-medium">
                  🔒 Safe & Secure 256-Bit Encrypted Payment Simulation
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
