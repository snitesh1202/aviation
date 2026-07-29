import React, { useState } from 'react';
import { RegistrationFormData } from '../types';
import { X, CheckCircle2, Lock, ShieldCheck, QrCode, CreditCard, Smartphone, Download, Sparkles, Flame, Check } from 'lucide-react';
import { AviationLogo } from './AviationLogo';
import { RazorpayButton } from './RazorpayButton';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  seatsLeft: number;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose, seatsLeft }) => {
  const [step, setStep] = useState<'payment' | 'success'>('payment');
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: 'Webinar Participant',
    email: '',
    phone: '',
    qualification: '12th Pass',
    preferredRole: 'Cabin Crew',
    paymentMethod: 'upi',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="bg-[#0F2C59] text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <AviationLogo size="sm" showTagline={false} />
            <span className="text-xs text-sky-200 font-semibold bg-white/10 px-2 py-0.5 rounded">
              Webinar Spot Booking
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Official Razorpay Payment Button */}
        {step === 'payment' && (
          <div className="p-6 space-y-5 text-center">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Only {seatsLeft} Seats Left for Next Live Batch
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 pt-1">
                Reserve Your Spot for ₹99
              </h3>
              <p className="text-slate-500 text-xs">
                Supports UPI, PhonePe, Google Pay, Paytm, Cards & NetBanking
              </p>
            </div>

            {/* Official Embedded Razorpay Payment Button Script */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-inner space-y-3">
              <p className="text-xs text-slate-600 font-semibold">
                Click the blue Razorpay button below to pay ₹99 securely:
              </p>
              
              <RazorpayButton buttonId="pl_TIr0RAv7M5fWzs" className="my-2 flex justify-center" />
            </div>

            {/* Subtle Navigation & Confirmation Link */}
            <div className="pt-2 border-t border-slate-100 space-y-2 text-center">
              <button
                disabled={isProcessing}
                onClick={handleSimulatePayment}
                className="text-xs text-slate-500 hover:text-slate-800 hover:underline cursor-pointer transition-colors py-1 block mx-auto font-medium"
              >
                {isProcessing ? 'Verifying payment status...' : "I've completed payment → Access Webinar Pass"}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Success Confirmation Screen */}
        {step === 'success' && (
          <div className="p-6 space-y-5 text-center bg-slate-50">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-100 px-3 py-1 rounded-full">
                Registration Confirmed!
              </span>
              <h3 className="text-2xl font-black text-slate-900 pt-2">
                Welcome to Aviation Life, {formData.fullName}!
              </h3>
              <p className="text-slate-600 text-xs">
                Your ₹99 payment was successful. We have sent the joining pass to <strong>{formData.email}</strong>.
              </p>
            </div>

            {/* Ticket Card */}
            <div className="bg-white p-4 rounded-2xl border-2 border-dashed border-sky-300 shadow-xs text-left space-y-2">
              <div className="flex justify-between items-center text-xs border-b border-slate-100 pb-2">
                <span className="font-bold text-[#0F2C59]">LIVE WEBINAR PASS</span>
                <span className="text-emerald-600 font-mono font-bold">#AVL-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="text-xs space-y-1 text-slate-700">
                <p><strong>Candidate:</strong> {formData.fullName}</p>
                <p><strong>Target Role:</strong> {formData.preferredRole}</p>
                <p><strong>Batch Time:</strong> Upcoming Sunday, 11:00 AM IST</p>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => alert(`Demo: Redirecting to Official WhatsApp Group for ${formData.fullName}...`)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Join Official WhatsApp Group</span>
              </button>

              <button
                onClick={() => alert('Downloading Career Roadmap PDF...')}
                className="w-full bg-sky-50 hover:bg-sky-100 text-[#0284C7] font-bold py-2.5 px-4 rounded-xl border border-sky-200 transition-all text-xs cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Bonus Career Roadmap PDF</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-xs text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
            >
              Close & Return to Landing Page
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
