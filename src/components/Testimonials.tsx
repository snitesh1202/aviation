import React from 'react';
import { Star, Award, CheckCircle2, Play, Sparkles, Quote, ShieldCheck } from 'lucide-react';

interface TestimonialsProps {
  onRegisterClick: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onRegisterClick }) => {
  return (
    <section className="py-8 sm:py-20 bg-gradient-to-b from-white via-slate-50/80 to-white border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 text-[#0284C7] font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-sky-100/80 px-3 py-1 rounded-full border border-sky-200 mb-2 sm:mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" /> Real Student Success
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hear From Our Successful Students
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-600">
            Discover how aspiring candidates turned their dream of flying into reality with clear roadmap & interview guidance.
          </p>
        </div>

        {/* Featured Video Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-14">
          
          {/* Featured Video 1 - Komal Preet */}
          <div className="bg-gradient-to-br from-[#0F2C59] via-[#1E3A8A] to-[#0284C7] rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-2xl text-white border border-slate-700/50 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Video Embed Container */}
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 bg-slate-950 group">
                <iframe
                  className="w-full h-full rounded-2xl"
                  src="https://www.youtube.com/embed/NLLE5vNxxLA?rel=0"
                  title="Komal Preet - Selected as Air India Cabin Crew"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <p className="text-xs text-sky-200 text-center flex items-center justify-center gap-1.5">
                <Play className="w-3 h-3 text-amber-300 fill-amber-300" /> Watch Komal Preet's real interview experience
              </p>

              {/* Info Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    Komal Preet
                  </h3>
                  <p className="text-amber-300 font-bold text-xs sm:text-sm flex items-center gap-2 mt-0.5">
                    <span>Selected as Cabin Crew</span>
                    <span className="bg-white/20 px-2 py-0.5 rounded text-[11px] text-white">✈️ Air India</span>
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-900 font-extrabold text-[11px] px-2.5 py-1 rounded-full shadow-xs">
                  <Award className="w-3.5 h-3.5 text-slate-900" /> AIR INDIA SELECTION
                </div>
              </div>

              <div className="relative bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/15 text-slate-100 text-xs sm:text-sm italic leading-relaxed">
                <Quote className="w-5 h-5 text-sky-300/40 absolute -top-1.5 -left-1 rotate-180" />
                "Attending the Aviation Life webinar gave me absolute clarity on grooming standards, height assessment, and HR interview questions for Air India. Cleared in 1st attempt!"
              </div>

              <ul className="space-y-1.5 text-xs text-sky-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Role: Flight Attendant / Cabin Crew</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Airline: Air India</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 mt-2 border-t border-white/10">
              <button
                onClick={onRegisterClick}
                className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold py-3 px-4 rounded-xl shadow-lg transition-all text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Get Hired Like Komal — Book @ ₹99</span>
              </button>
            </div>
          </div>

          {/* Featured Video 2 - Kartik */}
          <div className="bg-gradient-to-br from-[#0F2C59] via-[#1E3A8A] to-[#0284C7] rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-2xl text-white border border-slate-700/50 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Video Embed Container */}
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 bg-slate-950 group">
                <iframe
                  className="w-full h-full rounded-2xl"
                  src="https://www.youtube.com/embed/oKGRPTVJZiQ?rel=0"
                  title="Kartik - Selected in Air India"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <p className="text-xs text-sky-200 text-center flex items-center justify-center gap-1.5">
                <Play className="w-3 h-3 text-amber-300 fill-amber-300" /> Watch Kartik's real selection journey & guidance
              </p>

              {/* Info Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    Kartik
                  </h3>
                  <p className="text-amber-300 font-bold text-xs sm:text-sm flex items-center gap-2 mt-0.5">
                    <span>Selected in Airline Operations</span>
                    <span className="bg-white/20 px-2 py-0.5 rounded text-[11px] text-white">✈️ Air India</span>
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-900 font-extrabold text-[11px] px-2.5 py-1 rounded-full shadow-xs">
                  <Award className="w-3.5 h-3.5 text-slate-900" /> AIR INDIA SELECTION
                </div>
              </div>

              <div className="relative bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/15 text-slate-100 text-xs sm:text-sm italic leading-relaxed">
                <Quote className="w-5 h-5 text-sky-300/40 absolute -top-1.5 -left-1 rotate-180" />
                "Aviation Life guided me step-by-step through the Air India recruitment process, grooming expectations, and interview rounds. Truly thankful to Aashish Sir & the team!"
              </div>

              <ul className="space-y-1.5 text-xs text-sky-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Selection: Air India</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Attended Aviation Life Career Guidance Roadmap</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 mt-2 border-t border-white/10">
              <button
                onClick={onRegisterClick}
                className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold py-3 px-4 rounded-xl shadow-lg transition-all text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Get Hired Like Kartik — Book @ ₹99</span>
              </button>
            </div>
          </div>

        </div>

        {/* Additional Student Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
          
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-100">
                  IndiGo Airlines
                </span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80"
                  alt="Aman Deep"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">Aman Deep</h4>
                  <p className="text-[11px] text-[#0284C7] font-semibold">Ground Staff Executive</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "I was completely lost after 12th. This 2-hour session explained exact ground staff eligibility and resume techniques. Cleared my IndiGo interview within 3 weeks!"
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified Student Review
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-red-700 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-100">
                  SpiceJet
                </span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="Simran Kaur"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">Simran Kaur</h4>
                  <p className="text-[11px] text-[#0284C7] font-semibold">Customer Service Executive</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "Instead of paying ₹1.5 Lakhs to an institute, I spent ₹99 on Aviation Life. The interview question guide & confidence tips were spot-on!"
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified Student Review
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100">
                  Vistara
                </span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                  alt="Rahul Malhotra"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">Rahul Malhotra</h4>
                  <p className="text-[11px] text-[#0284C7] font-semibold">Airport Operations</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "Loved the clear breakdown of airport floor operations and salary progression. Highly recommended for every 12th & graduate student!"
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified Student Review
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
