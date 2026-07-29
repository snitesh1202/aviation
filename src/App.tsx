import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { WhoShouldAttend } from './components/WhoShouldAttend';
import { WhatYouWillLearn } from './components/WhatYouWillLearn';
import { CareerOpportunities } from './components/CareerOpportunities';
import { SalaryCalculator } from './components/SalaryCalculator';
import { WebinarIncludes } from './components/WebinarIncludes';
import { WhyAttend } from './components/WhyAttend';
import { AboutUs } from './components/AboutUs';
import { Testimonials } from './components/Testimonials';
import { TrainerSection } from './components/TrainerSection';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';

export default function App() {
  const [seatsLeft] = useState(14);

  const handleOpenRegistration = () => {
    const paymentUrl = 'https://rzp.io/rzp/0M5Hn0R';
    try {
      const newWindow = window.open(paymentUrl, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.href = paymentUrl;
      }
    } catch {
      window.location.href = paymentUrl;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-sky-200 selection:text-sky-900">
      
      {/* Sticky Header with Alert Bar */}
      <Header onRegisterClick={handleOpenRegistration} seatsLeft={seatsLeft} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onRegisterClick={handleOpenRegistration} seatsLeft={seatsLeft} />

        {/* Real Student Success & Testimonial Video */}
        <Testimonials onRegisterClick={handleOpenRegistration} />

        {/* High Trust Metrics Bar */}
        <TrustBar />

        {/* Dedicated Trainer & Mentor Section - Aashish Sahu Sir */}
        <TrainerSection onRegisterClick={handleOpenRegistration} />

        {/* Section 2: Is This Webinar For You? */}
        <WhoShouldAttend onRegisterClick={handleOpenRegistration} />

        {/* Section 3: What You'll Learn */}
        <WhatYouWillLearn onRegisterClick={handleOpenRegistration} />

        {/* Section 4: Career Opportunities */}
        <CareerOpportunities onRegisterClick={handleOpenRegistration} />

        {/* Interactive Eligibility & Salary Tool */}
        <SalaryCalculator onRegisterClick={handleOpenRegistration} />

        {/* Section 5: Webinar Includes (Bonuses) */}
        <WebinarIncludes onRegisterClick={handleOpenRegistration} />

        {/* Section 6: Why Attend? */}
        <WhyAttend onRegisterClick={handleOpenRegistration} />

        {/* Section 7: About Aviation Life */}
        <AboutUs />

        {/* Section 8: Pricing */}
        <Pricing onRegisterClick={handleOpenRegistration} seatsLeft={seatsLeft} />

        {/* Section 9: Frequently Asked Questions */}
        <FAQ />

        {/* Section 10: Final CTA */}
        <FinalCTA onRegisterClick={handleOpenRegistration} seatsLeft={seatsLeft} />
      </main>

      {/* Footer */}
      <Footer onRegisterClick={handleOpenRegistration} />

      {/* Mobile Sticky CTA Bar */}
      <StickyMobileBar onRegisterClick={handleOpenRegistration} seatsLeft={seatsLeft} />

    </div>
  );
}
