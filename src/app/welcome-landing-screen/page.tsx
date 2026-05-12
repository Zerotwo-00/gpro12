import React from 'react';
import HeroSection from './components/HeroSection';
import StatsRow from './components/StatsRow';
import FeaturesGrid from './components/FeaturesGrid';
import PlatformPreview from './components/PlatformPreview';
import LandingFooter from './components/LandingFooter';

export default function WelcomeLandingScreen() {
  return (
    <main className="min-h-screen gradient-bg-hero grid-dots relative overflow-hidden" dir="rtl">
      {/* Ambient blobs */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full animate-pulse-slow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] rounded-full animate-pulse-slow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)', animationDelay: '2s' }}
      />
      <div
        className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 2xl:px-20">
        <HeroSection />
        <StatsRow />
        <FeaturesGrid />
        <PlatformPreview />
        <LandingFooter />
      </div>
    </main>
  );
}