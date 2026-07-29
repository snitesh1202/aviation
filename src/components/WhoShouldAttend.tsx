import React from 'react';
import { WHO_SHOULD_ATTEND } from '../data/landingData';
import { GraduationCap, Plane, HelpCircle, Briefcase, TrendingUp, CheckCircle2 } from 'lucide-react';

interface WhoShouldAttendProps {
  onRegisterClick: () => void;
}

export const WhoShouldAttend: React.FC<WhoShouldAttendProps> = ({ onRegisterClick }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'GraduationCap':
        return <GraduationCap className="w-7 h-7 text-[#0284C7]" />;
      case 'Plane':
        return <Plane className="w-7 h-7 text-[#0284C7]" />;
      case 'HelpCircle':
        return <HelpCircle className="w-7 h-7 text-[#0284C7]" />;
      case 'Briefcase':
        return <Briefcase className="w-7 h-7 text-[#0284C7]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-7 h-7 text-[#0284C7]" />;
      default:
        return <CheckCircle2 className="w-7 h-7 text-[#0284C7]" />;
    }
  };

  return (
    <section className="py-8 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
          <span className="inline-block text-[#0284C7] font-extrabold text-[11px] sm:text-sm tracking-wider uppercase bg-sky-50 px-3 py-1 rounded-full border border-sky-100 mb-2 sm:mb-3">
            Target Audience
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Is This Webinar For You?
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-600">
            This live webinar is specially crafted and perfect if you are:
          </p>
        </div>

        {/* Audience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {WHO_SHOULD_ATTEND.map((item, index) => (
            <div
              key={index}
              className="group relative bg-slate-50/70 hover:bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 hover:border-sky-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white group-hover:bg-sky-50 border border-slate-200 group-hover:border-sky-200 flex items-center justify-center mb-3 sm:mb-5 shadow-xs transition-colors">
                  {getIcon(item.iconName)}
                </div>
                <h3 className="text-base sm:text-xl font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors mb-1.5 sm:mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Ideal Participant Profile</span>
              </div>
            </div>
          ))}

          {/* Special summary card with CTA */}
          <div className="bg-gradient-to-br from-[#0F2C59] to-[#1E3A8A] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between shadow-lg">
            <div>
              <span className="inline-block text-amber-300 font-bold text-xs uppercase tracking-wider mb-2">
                Action Required
              </span>
              <h3 className="text-2xl font-black mb-3">
                Does this sound like your career goals?
              </h3>
              <p className="text-slate-200 text-sm leading-relaxed mb-6">
                Don't waste months figuring out requirements alone. Get complete clarity in just 2 hours!
              </p>
            </div>

            <button
              id="who-should-attend-cta-btn"
              onClick={onRegisterClick}
              className="w-full bg-[#0284C7] hover:bg-sky-500 text-white font-bold py-3 px-5 rounded-xl shadow-md transition-all text-center text-sm cursor-pointer"
            >
              Yes! Reserve My Spot for ₹99
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
