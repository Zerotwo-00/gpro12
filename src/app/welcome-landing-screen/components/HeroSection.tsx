'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HeroSection() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="pt-16 pb-12 text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      {/* Badge */}
      <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 text-sm text-muted-foreground">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse inline-block" />
        <span>منصة هندسية مفتوحة للجميع · بدون تسجيل دخول</span>
      </div>
      {/* Logo + Title */}
      <div className="flex flex-col items-center gap-3 mb-6">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center animate-float glow-blue"
          style={{ background: 'linear-gradient(135deg, #1d4ed8, #6366f1)' }}
        >
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <path d="M4 38 L22 8 L40 38" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 38 L40 38" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M22 8 C30 16, 36 22, 40 38" stroke="#a5b4fc" strokeWidth="2" strokeLinecap="round" fill="none" strokeDasharray="3 2" />
            <circle cx="22" cy="26" r="4" fill="none" stroke="#34d399" strokeWidth="2" />
          </svg>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight">
          <span className="gradient-text">GeoRoad</span>
          <span className="text-white"> Pro</span>
        </h1>
      </div>
      {/* Description */}
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 leading-relaxed">
        منصة هندسية متكاملة لحسابات{' '}
        <span className="text-primary font-semibold">الطرق والمساحة</span>
        {' '}وكميات البناء
      </p>
      <p className="text-base text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
        تصميم هندسي احترافي · حساب الكميات · التحويلات الهندسية · القوانين المرجعية
      </p>
      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={() => router?.push('/main-engineering-platform')}
          className="btn-primary text-lg px-10 py-4 flex items-center gap-2"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          ابدأ الحساب الآن
        </button>
        <button
          onClick={() => {
            const el = document.getElementById('features-section');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="btn-outline text-lg px-10 py-4 flex items-center gap-2"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4l3 3" strokeLinecap="round" />
          </svg>
          استعراض المميزات
        </button>
      </div>
      {/* Scroll indicator */}
      <div className="mt-16 flex flex-col items-center gap-2 text-muted-foreground text-sm animate-float-delay">
        <span>اكتشف المزيد</span>
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}