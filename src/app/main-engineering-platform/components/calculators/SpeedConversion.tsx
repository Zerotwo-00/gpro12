'use client';
import React, { useState } from 'react';

const SPEED_UNITS = [
  { id: 'kmh', label: 'كيلومتر/ساعة (كم/س)', factor: 1 },
  { id: 'ms', label: 'متر/ثانية (م/ث)', factor: 3.6 },
  { id: 'mph', label: 'ميل/ساعة (mph)', factor: 1.60934 },
  { id: 'knot', label: 'عقدة (knot)', factor: 1.852 },
  { id: 'fts', label: 'قدم/ثانية (ft/s)', factor: 1.09728 },
  { id: 'mach', label: 'ماخ (Mach)', factor: 1234.8 },
];

const ROAD_SPEEDS = [
  { label: 'طريق محلي', speed: 40, color: '#10b981' },
  { label: 'شارع رئيسي', speed: 60, color: '#3b82f6' },
  { label: 'طريق إقليمي', speed: 80, color: '#6366f1' },
  { label: 'طريق سريع', speed: 100, color: '#f59e0b' },
  { label: 'طريق سريع ممتاز', speed: 120, color: '#ef4444' },
];

export default function SpeedConversion() {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('kmh');

  const inputVal = parseFloat(value);
  const fromFactor = SPEED_UNITS?.find((u) => u?.id === fromUnit)?.factor ?? 1;
  const kmhValue = isNaN(inputVal) ? null : inputVal * fromFactor;

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#f59e0b" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" />
              <path d="M12 12l-4-4" strokeLinecap="round" />
              <path d="M12 8v4" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">تحويل السرعة</h3>
            <p className="text-xs text-muted-foreground">تحويل بين وحدات السرعة الهندسية</p>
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
              {SPEED_UNITS?.map((u) => (
                <option key={`spd-from-${u?.id}`} value={u?.id}>{u?.label}</option>
              ))}
            </select>
          </div>
        </div>

        {kmhValue !== null ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {SPEED_UNITS?.map((unit) => {
              const converted = kmhValue / unit?.factor;
              const isSource = unit?.id === fromUnit;
              return (
                <div
                  key={`spd-to-${unit?.id}`}
                  className={`p-3 rounded-lg border transition-all ${isSource ? 'border-primary/50 bg-primary/10' : 'glass-card'}`}
                >
                  <div className="text-xs text-muted-foreground mb-1">{unit?.label}</div>
                  <div className={`font-bold tabular-nums ${isSource ? 'text-primary' : 'text-white'}`}>
                    {parseFloat(converted?.toFixed(4))?.toLocaleString('en-US')}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6 text-muted-foreground text-sm">
            أدخل قيمة لعرض التحويلات الفورية
          </div>
        )}
      </div>
      {/* Design Speed Reference */}
      <div className="glass-card p-6">
        <h4 className="text-base font-bold text-white mb-4">السرعات التصميمية المرجعية</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ROAD_SPEEDS?.map((rs) => {
            const ms = rs?.speed / 3.6;
            return (
              <div key={`ref-speed-${rs?.speed}`} className="glass-card p-3 border" style={{ borderColor: rs?.color + '40' }}>
                <div className="text-xs text-muted-foreground mb-1">{rs?.label}</div>
                <div className="font-black tabular-nums" style={{ color: rs?.color }}>{rs?.speed} كم/س</div>
                <div className="text-xs text-muted-foreground mt-1">{ms?.toFixed(2)} م/ث</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}