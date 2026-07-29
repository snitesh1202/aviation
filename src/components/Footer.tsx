import React from 'react';
import { AviationLogo } from './AviationLogo';
import { ShieldCheck, Mail, Phone, Lock, Heart } from 'lucide-react';

interface FooterProps {
  onRegisterClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRegisterClick }) => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <AviationLogo size="md" className="brightness-110" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Helping aspiring aviation professionals understand the industry and choose the right career path with honest, practical guidance.
            </p>
            <div className="flex items-center gap-2 text-xs text-sky-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Official Aviation Life Orientation Platform</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">Hero Section</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Who Should Attend</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Webinar Curriculum</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career Opportunities</a></li>
              <li><a href="#pricing-section" className="hover:text-white transition-colors">Pricing & Ticket</a></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Aviation Life Support</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400" /> support@aviationlife.in
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400" /> +91 98765 43210 (Mon - Sat, 10 AM - 6 PM)
              </p>
              <div className="pt-2">
                <button
                  onClick={onRegisterClick}
                  className="bg-[#0284C7] hover:bg-sky-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all cursor-pointer"
                >
                  Register for Webinar — ₹99
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 text-center text-[11px] text-slate-500 space-y-2">
          <p>
            Disclaimer: Aviation Life is an independent career guidance platform. We provide educational roadmap webinars and preparation orientation. We are not a recruitment agency and do not sell guaranteed jobs.
          </p>
          <p>© {new Date().getFullYear()} Aviation Life. All rights reserved. Built for aspiring cabin crew and airport professionals.</p>
        </div>

      </div>
    </footer>
  );
};
