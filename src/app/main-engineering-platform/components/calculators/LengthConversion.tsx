'use client';
import React, { useState } from 'react';

const LENGTH_UNITS = [
  { id: 'mm', label: 'ملليمتر (ملم)', factor: 0.001 },
  { id: 'cm', label: 'سنتيمتر (سم)', factor: 0.01 },
  { id: 'm', label: 'متر (م)', factor: 1 },
  { id: 'km', label: 'كيلومتر (كم)', factor: 1000 },
  { id: 'inch', label: 'بوصة (inch)', factor: 0.0254 },
  { id: 'ft', label: 'قدم (ft)', factor: 0.3048 },
  { id: 'yard', label: 'ياردة (yd)', factor: 0.9144 },
  { id: 'mile', label: 'ميل (mile)', factor: 1609.344 },
  { id: 'nautical', label: 'ميل بحري', factor: 1852 },
  { id: 'chain', label: 'Chain (مساحة)', factor: 20.1168 },
  { id: 'link', label: 'Link (مساحة)', factor: 0.201168 },
  { id: 'rod', label: 'Rod / Pole', factor: 5.0292 },
];

export default function LengthConversion() {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('m');

  const inputVal = parseFloat(value);
  const fromFactor = LENGTH_UNITS?.find((u) => u?.id === fromUnit)?.factor ?? 1;
  const baseValue = isNaN(inputVal) ? null : inputVal * fromFactor;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.15)' }}>
          <svg width="20" height="20" fill="none" stroke="#10b981" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M4 12h16M4 12l4-4M4 12l4 4M20 12l-4-4M20 12l-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">تحويل الأطوال</h3>
          <p className="text-xs text-muted-foreground">تحويل بين وحدات الأطوال المترية والإنجليزية والمساحية</p>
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
            {LENGTH_UNITS?.map((u) => (
              <option key={`len-from-${u?.id}`} value={u?.id}>{u?.label}</option>
            ))}
          </select>
        </div>
      </div>
      {baseValue !== null ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {LENGTH_UNITS?.map((unit) => {
            const converted = baseValue / unit?.factor;
            const isSource = unit?.id === fromUnit;
            return (
              <div
                key={`len-to-${unit?.id}`}
                className={`p-3 rounded-lg border transition-all ${isSource ? 'border-primary/50 bg-primary/10' : 'glass-card'}`}
              >
                <div className="text-xs text-muted-foreground mb-1">{unit?.label}</div>
                <div className={`font-bold tabular-nums text-sm ${isSource ? 'text-primary' : 'text-white'}`}>
                  {converted >= 1e9
                    ? converted?.toExponential(3)
                    : converted < 0.00001 && converted > 0
                    ? converted?.toExponential(4)
                    : parseFloat(converted?.toFixed(6))?.toLocaleString('en-US')}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground text-sm">
          أدخل قيمة لعرض التحويلات الفورية لجميع الوحدات
        </div>
      )}
    </div>
  );
}