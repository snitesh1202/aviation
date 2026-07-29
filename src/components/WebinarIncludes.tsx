import React from 'react';
import { WEBINAR_INCLUDES } from '../data/landingData';
import { CheckCircle2, Download, FileCheck, Award, MessageSquareText, Sparkles, ArrowRight } from 'lucide-react';

interface WebinarIncludesProps {
  onRegisterClick: () => void;
}

export const WebinarIncludes: React.FC<WebinarIncludesProps> = ({ onRegisterClick }) => {
  const getBonusIcon = (title: string) => {
    if (title.includes('Q&A')) return <MessageSquareText className="w-6 h-6 text-[#0284C7]" />;
    if (title.includes('PDF')) return <Download className="w-6 h-6 text-[#0284C7]" />;
    if (title.includes('Checklist')) return <FileCheck className="w-6 h-6 text-[#0284C7]" />;
    return <Award className="w-6 h-6 text-[#0284C7]" />;
  };

  return (
    <section className="py-8 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
          <span className="inline-block text-emerald-700 font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-2 sm:mb-3">
            ₹1,999 Value Included Free
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Webinar Includes — Free Bonus Resources
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-600">
            Every registered student receives instant access to these essential aviation career tools.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {WEBINAR_INCLUDES.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50/70 p-4 sm:p-6 rounded-2xl border border-slate-200/90 hover:border-sky-300 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center">
                    {getBonusIcon(item.title)}
                  </div>
                  <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full uppercase">
                    {item.badge}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs mb-1">
                  <CheckCircle2 className="w-4 h-4" /> Included Free
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-200/60 text-xs font-semibold text-[#0284C7] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Instant Access on Registration
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#0F2C59] to-[#0284C7] text-white p-6 sm:p-8 rounded-3xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xl font-bold">Get all 4 bonuses + 2-hour live session for ₹99</h4>
            <p className="text-sky-100 text-sm">Offer valid for the current batch only. Seats filling fast!</p>
          </div>
          <button
            id="webinar-includes-cta-btn"
            onClick={onRegisterClick}
            className="shrink-0 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold px-8 py-3.5 rounded-xl shadow-md transition-all text-base cursor-pointer"
          >
            Claim All Bonuses for ₹99
          </button>
        </div>

      </div>
    </section>
  );
};
