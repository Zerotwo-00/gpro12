'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function PlatformHeader() {
  const router = useRouter();

  const handlePrint = () => {
    toast?.success('جاري تحضير الطباعة...');
    setTimeout(() => window.print(), 500);
  };

  return (
    <header className="glass-card-strong border-b border-white/10 sticky top-0 z-50 no-print" style={{ borderRadius: 0 }}>
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 h-16 flex items-center justify-between">
        {/* Logo + Name */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => router?.push('/')}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #1d4ed8, #6366f1)' }}
          >
            <svg width="20" height="20" viewBox="0 0 44 44" fill="none">
              <path d="M4 38 L22 8 L40 38" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 38 L40 38" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
              <circle cx="22" cy="26" r="5" fill="none" stroke="#34d399" strokeWidth="2.5" />
            </svg>
          </div>
          <div>
            <span className="text-lg font-black text-white">GeoRoad</span>
            <span className="text-lg font-black gradient-text"> Pro</span>
          </div>
        </div>

        {/* Center badge */}
        <div className="hidden md:flex items-center gap-2 glass-card px-4 py-1.5 text-sm text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>منصة هندسة الطرق والمساحة</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 glass-card px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" strokeLinecap="round" />
              <rect x="6" y="14" width="12" height="8" rx="1" />
            </svg>
            <span className="hidden sm:inline">طباعة</span>
          </button>

          <button
            onClick={() => router?.push('/')}
            className="flex items-center gap-2 glass-card px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-white transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span className="hidden sm:inline">الرئيسية</span>
          </button>
        </div>
      </div>
    </header>
  );
}