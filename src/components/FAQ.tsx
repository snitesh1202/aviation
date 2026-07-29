import React, { useState } from 'react';
import { FAQS } from '../data/landingData';
import { ChevronDown, HelpCircle, MessageCircleQuestion } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-5 sm:mb-12">
          <span className="inline-block text-[#0284C7] font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-sky-50 px-3 py-1 rounded-full border border-sky-100 mb-2 sm:mb-3">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 sm:mt-2 text-slate-600 text-xs sm:text-base">
            Everything you need to know about the Aviation Life Live Webinar.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-2.5 sm:space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-slate-50/80 rounded-xl sm:rounded-2xl border border-slate-200/90 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-3.5 sm:p-6 flex items-center justify-between gap-3 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircleQuestion className="w-5 h-5 text-[#0284C7] shrink-0" />
                    <span className="font-bold text-slate-900 text-base sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full bg-white border border-slate-200 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-sky-50 text-[#0284C7]' : 'text-slate-500'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
