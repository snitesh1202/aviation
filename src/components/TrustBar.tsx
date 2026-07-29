import React from 'react';
import { Users, Star, Award, ShieldAlert, Sparkles } from 'lucide-react';

export const TrustBar: React.FC = () => {
  return (
    <div className="bg-[#0F2C59] text-white py-4 sm:py-8 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-700/60">
          
          <div className="pt-2 md:pt-0 flex flex-col items-center">
            <div className="p-2 rounded-full bg-white/10 mb-1 sm:mb-2">
              <Users className="w-4 h-4 sm:w-6 sm:h-6 text-sky-300" />
            </div>
            <span className="text-xl sm:text-3xl font-extrabold text-white">5,000+</span>
            <span className="text-[11px] sm:text-sm text-slate-300 mt-0.5">Aspirants Guided</span>
          </div>

          <div className="pt-2 md:pt-0 flex flex-col items-center">
            <div className="p-2 rounded-full bg-white/10 mb-1 sm:mb-2">
              <Star className="w-4 h-4 sm:w-6 sm:h-6 text-amber-300 fill-amber-300" />
            </div>
            <span className="text-xl sm:text-3xl font-extrabold text-white">4.9 / 5.0</span>
            <span className="text-[11px] sm:text-sm text-slate-300 mt-0.5">Student Rating</span>
          </div>

          <div className="pt-2 md:pt-0 flex flex-col items-center">
            <div className="p-2 rounded-full bg-white/10 mb-1 sm:mb-2">
              <Award className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-300" />
            </div>
            <span className="text-xl sm:text-3xl font-extrabold text-white">100% Real</span>
            <span className="text-[11px] sm:text-sm text-slate-300 mt-0.5">Airline Guidance</span>
          </div>

          <div className="pt-2 md:pt-0 flex flex-col items-center">
            <div className="p-2 rounded-full bg-white/10 mb-1 sm:mb-2">
              <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-sky-300" />
            </div>
            <span className="text-xl sm:text-3xl font-extrabold text-white">₹99 Only</span>
            <span className="text-[11px] sm:text-sm text-slate-300 mt-0.5">Zero Hidden Fee</span>
          </div>

        </div>
      </div>
    </div>
  );
};
