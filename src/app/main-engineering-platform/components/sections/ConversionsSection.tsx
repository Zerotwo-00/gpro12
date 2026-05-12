'use client';
import React, { useState } from 'react';
import AreaConversion from '../calculators/AreaConversion';
import AngleConversion from '../calculators/AngleConversion';
import LengthConversion from '../calculators/LengthConversion';
import SpeedConversion from '../calculators/SpeedConversion';

type CTab = 'area' | 'angle' | 'length' | 'speed';

const cTabs: { id: CTab; label: string }[] = [
  { id: 'area', label: 'المساحات' },
  { id: 'angle', label: 'الزوايا' },
  { id: 'length', label: 'الأطوال' },
  { id: 'speed', label: 'السرعة' },
];

export default function ConversionsSection() {
  const [active, setActive] = useState<CTab>('area');

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-2xl font-black text-white mb-1">التحويلات الهندسية</h2>
        <p className="text-muted-foreground text-sm">تحويل وحدات القياس المستخدمة في الهندسة المدنية</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {cTabs.map((t) => (
          <button
            key={`conv-sub-${t.id}`}
            onClick={() => setActive(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 ${
              active === t.id ? 'sub-tab-active' : 'sub-tab-inactive'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div>
        {active === 'area' && <AreaConversion />}
        {active === 'angle' && <AngleConversion />}
        {active === 'length' && <LengthConversion />}
        {active === 'speed' && <SpeedConversion />}
      </div>
    </div>
  );
}