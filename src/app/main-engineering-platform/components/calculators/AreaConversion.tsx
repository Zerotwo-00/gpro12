'use client';
import React, { useState } from 'react';

const AREA_UNITS = [
  { id: 'sqm', label: 'متر مربع (م²)', factor: 1 },
  { id: 'sqkm', label: 'كيلومتر مربع (كم²)', factor: 1e6 },
  { id: 'sqcm', label: 'سنتيمتر مربع (سم²)', factor: 0.0001 },
  { id: 'sqmm', label: 'ملليمتر مربع (ملم²)', factor: 1e-6 },
  { id: 'hectare', label: 'هكتار', factor: 10000 },
  { id: 'dunum', label: 'دونم', factor: 1000 },
  { id: 'acre', label: 'فدان (Acre)', factor: 4046.856 },
  { id: 'sqft', label: 'قدم مربع (ft²)', factor: 0.0929 },
  { id: 'sqyd', label: 'ياردة مربعة (yd²)', factor: 0.8361 },
  { id: 'sqinch', label: 'بوصة مربعة (in²)', factor: 0.000645 },
];

export default function AreaConversion() {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('sqm');

  const inputVal = parseFloat(value);
  const fromFactor = AREA_UNITS?.find((u) => u?.id === fromUnit)?.factor ?? 1;
  const baseValue = isNaN(inputVal) ? null : inputVal * fromFactor;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.15)' }}>
          <svg width="20" height="20" fill="none" stroke="#3b82f6" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18M9 3v18" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">تحويل المساحات</h3>
          <p className="text-xs text-muted-foreground">تحويل فوري بين جميع وحدات المساحة</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-1.5">القيمة</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e?.target?.value)}
            placeholder="أدخل القيمة"
            className="input-field text-lg font-bold"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-foreground mb-1.5">من وحدة</label>
          <select value={fromUnit} onChange={(e) => setFromUnit(e?.target?.value)} className="input-field">
            {AREA_UNITS?.map((u) => (
              <option key={`area-from-${u?.id}`} value={u?.id}>{u?.label}</option>
            ))}
          </select>
        </div>
      </div>
      {baseValue !== null ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {AREA_UNITS?.map((unit) => {
            const converted = baseValue / unit?.factor;
            const isSource = unit?.id === fromUnit;
            return (
              <div
                key={`area-to-${unit?.id}`}
                className={`p-3 rounded-lg border transition-all ${isSource ? 'border-primary/50 bg-primary/10' : 'glass-card'}`}
              >
                <div className="text-xs text-muted-foreground mb-1">{unit?.label}</div>
                <div className={`font-bold tabular-nums text-sm ${isSource ? 'text-primary' : 'text-white'}`}>
                  {converted >= 1e9
                    ? converted?.toExponential(3)
                    : converted < 0.0001 && converted > 0
                    ? converted?.toExponential(4)
                    : parseFloat(converted?.toFixed(6))?.toLocaleString('en-US')}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground text-sm">
          أدخل قيمة لعرض التحويلات الفورية
        </div>
      )}
    </div>
  );
}