import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import WhyChoose from './components/WhyChoose';
import AppScreenshots from './components/AppScreenshots';
import ReferralEarnings from './components/ReferralEarnings';
import Security from './components/Security';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-primary)] text-white font-sans selection:bg-accent-violet/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <WhyChoose />
        <AppScreenshots />
        <HowItWorks />
        <ReferralEarnings />
        <Security />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
