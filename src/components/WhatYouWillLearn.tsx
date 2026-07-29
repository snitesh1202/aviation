import React from 'react';
import { WHAT_YOU_WILL_LEARN } from '../data/landingData';
import { Check, Globe, Users, Sparkles, Headphones, CheckSquare, DollarSign, Award, FileText, AlertTriangle, Target, ArrowRight } from 'lucide-react';

interface WhatYouWillLearnProps {
  onRegisterClick: () => void;
}

export const WhatYouWillLearn: React.FC<WhatYouWillLearnProps> = ({ onRegisterClick }) => {
  const renderIcon = (name: string) => {
    switch (name) {
      case 'Globe': return <Globe className="w-5 h-5 text-[#0284C7]" />;
      case 'Users': return <Users className="w-5 h-5 text-[#0284C7]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#0284C7]" />;
      case 'Headphones': return <Headphones className="w-5 h-5 text-[#0284C7]" />;
      case 'CheckSquare': return <CheckSquare className="w-5 h-5 text-[#0284C7]" />;
      case 'DollarSign': return <DollarSign className="w-5 h-5 text-[#0284C7]" />;
      case 'Award': return <Award className="w-5 h-5 text-[#0284C7]" />;
      case 'FileText': return <FileText className="w-5 h-5 text-[#0284C7]" />;
      case 'AlertTriangle': return <AlertTriangle className="w-5 h-5 text-[#0284C7]" />;
      case 'Target': return <Target className="w-5 h-5 text-[#0284C7]" />;
      default: return <Check className="w-5 h-5 text-[#0284C7]" />;
    }
  };

  return (
    <section className="py-8 sm:py-20 bg-slate-50/80 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
          <span className="inline-block text-[#0284C7] font-extrabold text-[11px] sm:text-sm tracking-wider uppercase bg-sky-100/80 px-3 py-1 rounded-full border border-sky-200 mb-2 sm:mb-3">
            Webinar Curriculum
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What You'll Learn in 2 Hours
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-600">
            A comprehensive, zero-fluff breakdown covering everything required to secure your airline job.
          </p>
        </div>

        {/* 10 Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-6">
          {WHAT_YOU_WILL_LEARN.map((item, index) => (
            <div
              key={index}
              className="bg-white p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex items-start gap-3 sm:gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 mt-0.5">
                {renderIcon(item.iconName)}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold text-xs bg-emerald-50 px-2 py-0.5 rounded">
                    Module {index + 1}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Callout Footer */}
        <div className="mt-12 text-center bg-white border border-sky-200 p-6 sm:p-8 rounded-3xl shadow-sm max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <h4 className="text-lg font-bold text-slate-900">Ready to master all 10 modules live?</h4>
            <p className="text-slate-600 text-sm">Includes downloadable Career Roadmap PDF & Q&A session.</p>
          </div>
          <button
            id="what-you-learn-cta-btn"
            onClick={onRegisterClick}
            className="shrink-0 inline-flex items-center gap-2 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-all text-sm cursor-pointer"
          >
            <span>Register Now for ₹99</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
