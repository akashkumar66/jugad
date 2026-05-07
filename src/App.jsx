import React from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProofStrip from './components/SocialProofStrip';
import Reality from './components/Reality';
import EmotionalStory from './components/EmotionalStory';
import SolutionIntro from './components/SolutionIntro';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import BillComparison from './components/BillComparison';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import TrustSection from './components/TrustSection';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

function App() {
  return (
    <>
      <Navbar />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Social Proof Strip */}
      <SocialProofStrip />

      {/* 3. Reality — 2 Types of Patients */}
      <Reality />

      {/* 4. Emotional Story */}
      <EmotionalStory />

      {/* 5. Solution Intro */}
      <SolutionIntro />

      {/* 6. How It Works */}
      <HowItWorks />

      {/* 7. Benefits Grid */}
      <Benefits />

      {/* 8. Before / After Bill Comparison */}
      <BillComparison />

      {/* 9. Testimonials */}
      <Testimonials />

      {/* 10. Pricing */}
      <Pricing />

      {/* 11. Trust Section */}
      <TrustSection />

      {/* 12. FAQ */}
      <FAQ />

      {/* 13. Final CTA */}
      <FinalCTA />

      {/* Footer */}
      <Footer />

      {/* Sticky CTA Bar */}
      <StickyCTA />
    </>
  );
}

export default App;
