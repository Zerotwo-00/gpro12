'use client';
import React, { useState } from 'react';
import EarthworkCalc from '../calculators/EarthworkCalc';
import AsphaltCalc from '../calculators/AsphaltCalc';
import ConcreteCalc from '../calculators/ConcreteCalc';
import RebarCalc from '../calculators/RebarCalc';
import PaintCalc from '../calculators/PaintCalc';
import TilesCalc from '../calculators/TilesCalc';

type QTab = 'earthwork' | 'asphalt' | 'concrete' | 'rebar' | 'paint' | 'tiles';

const qTabs: { id: QTab; label: string }[] = [
  { id: 'earthwork', label: 'أعمال التربة' },
  { id: 'asphalt', label: 'الأسفلت' },
  { id: 'concrete', label: 'الخرسانة' },
  { id: 'rebar', label: 'حديد التسليح' },
  { id: 'paint', label: 'الدهان' },
  { id: 'tiles', label: 'البلاط' },
];

export default function QuantitiesSection() {
  const [active, setActive] = useState<QTab>('earthwork');

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-2xl font-black text-white mb-1">حساب الكميات</h2>
        <p className="text-muted-foreground text-sm">حساب كميات مواد البناء والأعمال الترابية</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {qTabs.map((t) => (
          <button
            key={`qty-sub-${t.id}`}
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
        {active === 'earthwork' && <EarthworkCalc />}
        {active === 'asphalt' && <AsphaltCalc />}
        {active === 'concrete' && <ConcreteCalc />}
        {active === 'rebar' && <RebarCalc />}
        {active === 'paint' && <PaintCalc />}
        {active === 'tiles' && <TilesCalc />}
      </div>
    </div>
  );
}