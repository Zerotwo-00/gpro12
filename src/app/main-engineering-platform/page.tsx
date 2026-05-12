import React, { Suspense } from 'react';
import PlatformHeader from './components/PlatformHeader';
import PlatformTabs from './components/PlatformTabs';

export default function MainEngineeringPlatform() {
  return (
    <div className="min-h-screen gradient-bg-hero" dir="rtl">
      <div
        className="fixed top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none z-0 opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
      />
      <div
        className="fixed bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0 opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)' }}
      />
      <div className="relative z-10">
        <PlatformHeader />
        <Suspense fallback={<div className="max-w-screen-2xl mx-auto px-4 lg:px-10 xl:px-16 py-6" />}>
          <PlatformTabs />
        </Suspense>
      </div>
    </div>
  );
}