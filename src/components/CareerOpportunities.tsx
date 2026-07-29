import React, { useState } from 'react';
import { CAREER_OPPORTUNITIES } from '../data/landingData';
import { CareerRole } from '../types';
import { Plane, Users, Headphones, ShieldCheck, Compass, Ticket, QrCode, PhoneCall, CheckCircle, IndianRupee, GraduationCap, Sparkles } from 'lucide-react';

interface CareerOpportunitiesProps {
  onRegisterClick: () => void;
}

export const CareerOpportunities: React.FC<CareerOpportunitiesProps> = ({ onRegisterClick }) => {
  const [activeRole, setActiveRole] = useState<CareerRole>(CAREER_OPPORTUNITIES[0]);

  const getRoleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Plane': return <Plane className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Headphones': return <Headphones className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Ticket': return <Ticket className="w-5 h-5" />;
      case 'QrCode': return <QrCode className="w-5 h-5" />;
      case 'PhoneCall': return <PhoneCall className="w-5 h-5" />;
      default: return <Plane className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-8 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-12">
          <span className="inline-block text-[#0284C7] font-extrabold text-[11px] sm:text-sm tracking-wider uppercase bg-sky-50 px-3 py-1 rounded-full border border-sky-100 mb-2 sm:mb-3">
            Aviation Job Pathways
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Explore 8 High-Demand Career Opportunities
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-lg text-slate-600">
            Learn requirements, salary scales, and interview roadmaps for each role in our live 2-hour webinar.
          </p>
        </div>

        {/* Roles Quick Buttons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {CAREER_OPPORTUNITIES.map((role) => {
            const isSelected = activeRole.id === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setActiveRole(role)}
                className={`flex items-center gap-2.5 p-3 sm:p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F2C59] text-white border-[#0F2C59] shadow-md font-bold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 font-medium'
                }`}
              >
                <div className={`p-1.5 rounded-lg shrink-0 ${isSelected ? 'bg-sky-500/20 text-sky-300' : 'bg-white text-[#0284C7]'}`}>
                  {getRoleIcon(role.iconName)}
                </div>
                <span className="text-xs sm:text-sm leading-tight line-clamp-1">{role.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Role Deep Dive Showcase */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0F2C59] to-[#1E3A8A] text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Role Details */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full text-xs font-bold border border-sky-400/30">
                <Sparkles className="w-3.5 h-3.5" /> Featured Job Profile
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {activeRole.title}
              </h3>

              <p className="text-slate-300 text-base leading-relaxed">
                {activeRole.shortDesc}
              </p>

              {/* Stats & Requirements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                  <span className="text-xs text-sky-300 uppercase font-semibold block mb-1">Estimated Starting Salary</span>
                  <span className="text-xl sm:text-2xl font-black text-amber-400">{activeRole.salaryRange}</span>
                </div>

                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                  <span className="text-xs text-sky-300 uppercase font-semibold block mb-1">Minimum Qualification</span>
                  <span className="text-base sm:text-lg font-bold text-white">{activeRole.eligibility}</span>
                </div>
              </div>

              {/* Key Skills Pill List */}
              <div className="space-y-2">
                <span className="text-xs text-slate-300 font-semibold uppercase tracking-wider block">Key Airline Skills Required</span>
                <div className="flex flex-wrap gap-2">
                  {activeRole.keySkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-white/10 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/15 flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: CTA Box */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 text-center space-y-4">
              <div className="w-12 h-12 bg-sky-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
                {getRoleIcon(activeRole.iconName)}
              </div>
              <h4 className="text-lg font-bold text-white">
                Want to land a {activeRole.title} role?
              </h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Get the exact preparation roadmap, interview tips, and eligibility secrets in our live ₹99 webinar.
              </p>
              <button
                id="career-role-cta-btn"
                onClick={onRegisterClick}
                className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold py-3 px-4 rounded-xl shadow-md transition-all text-sm cursor-pointer"
              >
                Register for Roadmap — ₹99
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
