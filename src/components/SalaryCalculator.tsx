import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';

interface SalaryCalculatorProps {
  onRegisterClick: () => void;
}

export const SalaryCalculator: React.FC<SalaryCalculatorProps> = ({ onRegisterClick }) => {
  const [qualification, setQualification] = useState<'10th' | '12th' | 'graduate'>('12th');
  const [targetRole, setTargetRole] = useState<string>('cabin-crew');

  const roleData: Record<string, { title: string; minQual: string; startPay: string; year3Pay: string; airlines: string[] }> = {
    'cabin-crew': {
      title: 'Cabin Crew / Flight Attendant',
      minQual: '12th Pass (Minimum)',
      startPay: '₹45,000 - ₹65,000 / mo',
      year3Pay: '₹85,000 - ₹1,30,000 / mo',
      airlines: ['IndiGo', 'Air India', 'SpiceJet', 'Akasa Air', 'Qatar Airways']
    },
    'ground-staff': {
      title: 'Ground Staff Executive',
      minQual: '12th Pass / Graduate',
      startPay: '₹25,000 - ₹38,000 / mo',
      year3Pay: '₹45,000 - ₹65,000 / mo',
      airlines: ['Air India SATS', 'AISATS', 'Celebi', 'IndiGo Ground', 'SpiceJet']
    },
    'customer-service': {
      title: 'Airport Customer Service',
      minQual: '12th Pass / Graduate',
      startPay: '₹28,000 - ₹42,000 / mo',
      year3Pay: '₹50,000 - ₹75,000 / mo',
      airlines: ['Vistara', 'Air India', 'IndiGo', 'Encalm Lounges']
    },
    'operations': {
      title: 'Airport Operations & Ramp',
      minQual: 'Graduation Preferred',
      startPay: '₹32,000 - ₹45,000 / mo',
      year3Pay: '₹60,000 - ₹95,000 / mo',
      airlines: ['AAI Cargo', 'IndiGo Ramp', 'Air India Cargo', 'GMR Airports']
    }
  };

  const current = roleData[targetRole] || roleData['cabin-crew'];

  return (
    <section className="py-8 sm:py-20 bg-sky-50/50 border-y border-sky-100">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-10">
          <span className="inline-block text-[#0284C7] font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-sky-100/80 px-3 py-1 rounded-full border border-sky-200 mb-2 sm:mb-3">
            Interactive Eligibility Tool
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Check Your Aviation Eligibility & Salary Potential
          </h2>
          <p className="mt-1.5 sm:mt-2 text-slate-600 text-xs sm:text-base">
            Select your educational background and target role to view starting salary ranges.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/90 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Controls */}
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  1. Your Current Qualification Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: '10th', label: '10th Pass' },
                    { id: '12th', label: '12th Pass' },
                    { id: 'graduate', label: 'Graduate' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setQualification(item.id as any)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        qualification === item.id
                          ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  2. Target Aviation Role
                </label>
                <div className="space-y-2">
                  {[
                    { id: 'cabin-crew', label: 'Cabin Crew / Flight Attendant' },
                    { id: 'ground-staff', label: 'Ground Staff & Check-in' },
                    { id: 'customer-service', label: 'Airport Customer Service' },
                    { id: 'operations', label: 'Airport Operations & Ramp' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setTargetRole(r.id)}
                      className={`w-full py-3 px-4 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all border flex items-center justify-between cursor-pointer ${
                        targetRole === r.id
                          ? 'bg-[#0F2C59] text-white border-[#0F2C59]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span>{r.label}</span>
                      {targetRole === r.id && <Sparkles className="w-4 h-4 text-amber-300" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Outcome Result Card */}
            <div className="bg-gradient-to-br from-slate-900 to-[#0F2C59] text-white p-6 rounded-2xl flex flex-col justify-between border border-slate-800">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-bold text-sky-300 uppercase tracking-wider">Salary Breakdown</span>
                  <span className="text-[11px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">
                    Verified Estimates
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  {current.title}
                </h3>

                <div className="space-y-3 pt-1">
                  <div>
                    <span className="text-[11px] text-slate-400 block">Starting Salary (Fresher)</span>
                    <span className="text-2xl font-black text-amber-400">{current.startPay}</span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 block">3-Year Growth Potential</span>
                    <span className="text-lg font-bold text-emerald-300">{current.year3Pay}</span>
                  </div>

                  <div className="pt-2">
                    <span className="text-[11px] text-slate-400 block mb-1">Top Hiring Companies</span>
                    <div className="flex flex-wrap gap-1.5">
                      {current.airlines.map((a, i) => (
                        <span key={i} className="text-[10px] bg-white/10 text-slate-200 px-2 py-0.5 rounded border border-white/10">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 mt-4">
                <button
                  id="salary-calc-cta-btn"
                  onClick={onRegisterClick}
                  className="w-full bg-[#0284C7] hover:bg-sky-500 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Get Complete Roadmap for {current.title} — ₹99</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
