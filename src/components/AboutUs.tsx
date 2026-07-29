import React from 'react';
import { ABOUT_AVIATION_LIFE } from '../data/landingData';
import { AviationLogo } from './AviationLogo';
import { Heart, Compass, ShieldCheck, Award } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <section className="py-8 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-sky-50/80 via-blue-50/50 to-slate-50 rounded-2xl sm:rounded-3xl p-4 sm:p-12 border border-slate-200/90 shadow-xs">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            
            {/* Left Column: Brand Logo & Story */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3">
                <AviationLogo size="lg" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {ABOUT_AVIATION_LIFE.heading}
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {ABOUT_AVIATION_LIFE.description}
              </p>

              <div className="flex items-center gap-2 text-sm font-bold text-[#0F2C59] bg-white px-4 py-2 rounded-xl border border-slate-200 w-fit">
                <Compass className="w-4 h-4 text-[#0284C7]" />
                <span>Mission: Honest & Practical Aviation Guidance for Every Aspirant</span>
              </div>
            </div>

            {/* Right Column: Key Metrics */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6 text-center border-b border-slate-100 pb-3">
                Aviation Life Impact
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {ABOUT_AVIATION_LIFE.stats.map((stat, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <span className="text-2xl sm:text-3xl font-black text-[#0284C7] block">
                      {stat.value}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center pt-4 border-t border-slate-100">
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-3 py-1 rounded-full">
                  ✅ 100% Student-Centric & Independent Orientation
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
