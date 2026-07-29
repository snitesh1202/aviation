import React from 'react';
import { Award, CheckCircle2, Sparkles, Briefcase, GraduationCap, ShieldCheck, UserCheck, Flame } from 'lucide-react';

interface TrainerSectionProps {
  onRegisterClick: () => void;
}

export const TrainerSection: React.FC<TrainerSectionProps> = ({ onRegisterClick }) => {
  return (
    <section id="trainer" className="py-8 sm:py-20 bg-gradient-to-b from-slate-900 via-[#0F2C59] to-[#1E3A8A] text-white relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Badge & Title */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 text-amber-300 font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-amber-400/15 border border-amber-400/30 px-3 py-1 rounded-full mb-2 sm:mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Learn From The Mastermind
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Meet Your Trainer & Mentor
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-300">
            Get trained directly by an industry veteran who has worked on the airport tarmac, flown in the cabin, and trained 1,100+ candidates.
          </p>
        </div>

        {/* Main Trainer Content Card */}
        <div className="bg-white/5 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Single Photo Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative group rounded-2xl overflow-hidden border border-white/20 shadow-xl bg-slate-950 aspect-[4/5] max-h-[460px] w-full mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                  alt="Aashish Sahu Sir - Founder, MD & CEO Aviation Life Academy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-95"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="inline-block bg-amber-400 text-slate-950 font-extrabold text-[11px] uppercase px-2.5 py-1 rounded-md mb-1.5 shadow-xs">
                    👑 Mastermind of Aviation
                  </span>
                  <p className="text-sm sm:text-base text-white font-black leading-tight">
                    Aashish Sahu Sir
                  </p>
                  <p className="text-xs text-amber-200/90 font-medium mt-0.5">
                    Founder, MD & CEO — Aviation Life Academy
                  </p>
                </div>
              </div>

              {/* Quick Badge */}
              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15 flex items-center gap-3 text-xs text-slate-200">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  <strong>100% Practical Insights:</strong> Learn real airline interview questions directly from someone who cracked 11+ airline interviews.
                </span>
              </div>
            </div>

            {/* Right Column: Bio & Achievements */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold px-3 py-1 rounded-full mb-2">
                  <Award className="w-3.5 h-3.5" /> Founder, MD & CEO
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Aashish Sahu Sir
                </h3>
                <p className="text-amber-300 font-bold text-sm sm:text-base mt-0.5">
                  Known as "The Mastermind of Aviation Industry"
                </p>
              </div>

              {/* Story Paragraphs */}
              <div className="space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  <strong className="text-white">Aashish Sahu Sir</strong> is the Founder, MD & CEO of <strong>Aviation Life Academy</strong>. With over <strong className="text-amber-300">10+ Years of rich experience</strong> in the Aviation Industry, he has worked across all key verticals — as Ground Staff on airport ramps, as Cabin Crew onboard flights, and as an official Airline Instructor.
                </p>
                <p>
                  Having personally <strong className="text-white">cracked 11+ airline interviews</strong> across different leading domestic and international airlines, he founded Aviation Life in 2020 to eliminate fake consultancy traps and guide students transparently.
                </p>
              </div>

              {/* Highlight Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-white/10 p-3.5 rounded-xl border border-white/10 text-center">
                  <span className="text-xl sm:text-2xl font-black text-amber-300 block">10+ Yrs</span>
                  <span className="text-[11px] text-slate-300">Aviation Experience</span>
                </div>
                <div className="bg-white/10 p-3.5 rounded-xl border border-white/10 text-center">
                  <span className="text-xl sm:text-2xl font-black text-emerald-400 block">1,100+</span>
                  <span className="text-[11px] text-slate-300">Selected Students</span>
                </div>
                <div className="bg-white/10 p-3.5 rounded-xl border border-white/10 text-center col-span-2 sm:col-span-1">
                  <span className="text-xl sm:text-2xl font-black text-sky-300 block">11+</span>
                  <span className="text-[11px] text-slate-300">Interviews Cracked</span>
                </div>
              </div>

              {/* Secret Strategy Banner */}
              <div className="bg-gradient-to-r from-amber-500/20 to-sky-500/20 p-4 rounded-2xl border border-amber-400/30 text-xs sm:text-sm text-slate-100 flex items-start gap-3">
                <Flame className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300 block font-bold mb-0.5">Live Secret Strategy Disclosure</strong>
                  In this 2-hour live session, Aashish Sahu Sir discloses his proven secret strategies to clear HR rounds, grooming tests, and body language evaluations.
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <button
                  onClick={onRegisterClick}
                  className="w-full sm:w-auto bg-[#0284C7] hover:bg-[#0369A1] text-white font-extrabold py-3.5 px-8 rounded-xl shadow-xl transition-all duration-200 cursor-pointer text-sm sm:text-base flex items-center justify-center gap-2 border border-sky-400/30"
                >
                  <UserCheck className="w-5 h-5 text-amber-300" />
                  <span>Join Live Webinar with Aashish Sahu Sir — ₹99</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
