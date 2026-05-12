'use client';
import React, { useState } from 'react';
import SuperelevationCalc from '../calculators/SuperelevationCalc';
import HorizontalCurveCalc from '../calculators/HorizontalCurveCalc';
import VerticalCurveCalc from '../calculators/VerticalCurveCalc';
import AADTCalc from '../calculators/AADTCalc';
import CrossSectionCalc from '../calculators/CrossSectionCalc';

type SubTab = 'superelevation' | 'horizontal' | 'vertical' | 'aadt' | 'crosssection';

const subTabs: { id: SubTab; label: string }[] = [
  { id: 'superelevation', label: 'الميل العرضي' },
  { id: 'horizontal', label: 'المنحنى الأفقي' },
  { id: 'vertical', label: 'المنحنى الرأسي' },
  { id: 'aadt', label: 'AADT وعدد الحارات' },
  { id: 'crosssection', label: 'المقطع العرضي' },
];

export default function DesignSection() {
  const [active, setActive] = useState<SubTab>('superelevation');

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-2xl font-black text-white mb-1">التصميم الهندسي</h2>
        <p className="text-muted-foreground text-sm">حسابات المنحنيات الأفقية والرأسية والميل العرضي وتصميم المقطع</p>
      </div>

      {/* Sub tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {subTabs.map((t) => (
          <button
            key={`design-sub-${t.id}`}
            onClick={() => setActive(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 ${
              active === t.id ? 'sub-tab-active' : 'sub-tab-inactive'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="transition-all duration-200">
        {active === 'superelevation' && <SuperelevationCalc />}
        {active === 'horizontal' && <HorizontalCurveCalc />}
        {active === 'vertical' && <VerticalCurveCalc />}
        {active === 'aadt' && <AADTCalc />}
        {active === 'crosssection' && <CrossSectionCalc />}
      </div>
    </div>
  );
}