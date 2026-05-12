'use client';
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import DesignSection from './sections/DesignSection';
import QuantitiesSection from './sections/QuantitiesSection';
import ConversionsSection from './sections/ConversionsSection';
import LawsSection from './sections/LawsSection';

type TabId = 'design' | 'quantities' | 'conversions' | 'laws';

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  {
    id: 'design',
    label: 'التصميم الهندسي',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'quantities',
    label: 'حساب الكميات',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'conversions',
    label: 'التحويلات',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'laws',
    label: 'القوانين الهندسية',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function PlatformTabs() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabId>('design');

  useEffect(() => {
    const tab = searchParams.get('tab') as TabId;
    if (tab && tabs.find((t) => t.id === tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 lg:px-10 xl:px-16 py-6">
      {/* Tab bar */}
      <div className="glass-card flex overflow-x-auto gap-1 p-1.5 mb-6 no-print" style={{ scrollbarWidth: 'none' }}>
        {tabs.map((tab) => (
          <button
            key={`tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              activeTab === tab.id ? 'tab-active' : 'tab-inactive'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {activeTab === 'design' && <DesignSection />}
        {activeTab === 'quantities' && <QuantitiesSection />}
        {activeTab === 'conversions' && <ConversionsSection />}
        {activeTab === 'laws' && <LawsSection />}
      </div>
    </div>
  );
}