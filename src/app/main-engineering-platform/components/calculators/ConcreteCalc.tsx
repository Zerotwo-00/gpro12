'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface ConcreteResult {
  volume: number;
  cement: number;
  sand: number;
  gravel: number;
  water: number;
  bags: number;
}

const mixRatios: Record<string, { c: number; s: number; g: number; w: number; label: string }> = {
  'B150': { c: 1, s: 3, g: 6, w: 0.6, label: 'B150 — عادي' },
  'B200': { c: 1, s: 2.5, g: 5, w: 0.55, label: 'B200 — متوسط' },
  'B250': { c: 1, s: 2, g: 4, w: 0.5, label: 'B250 — جيد' },
  'B300': { c: 1, s: 1.5, g: 3, w: 0.45, label: 'B300 — عالي' },
  'B350': { c: 1, s: 1.2, g: 2.5, w: 0.42, label: 'B350 — عالي جداً' },
};

export default function ConcreteCalc() {
  const [shape, setShape] = useState<'slab' | 'column' | 'beam' | 'footing'>('slab');
  const [dim1, setDim1] = useState('');
  const [dim2, setDim2] = useState('');
  const [dim3, setDim3] = useState('');
  const [mixGrade, setMixGrade] = useState('B250');
  const [wasteFactor, setWasteFactor] = useState('1.05');
  const [result, setResult] = useState<ConcreteResult | null>(null);

  const shapeLabels: Record<typeof shape, { d1: string; d2: string; d3: string; icon: string }> = {
    slab: { d1: 'الطول (م)', d2: 'العرض (م)', d3: 'السُمك (م)', icon: '▬' },
    column: { d1: 'العرض (م)', d2: 'العمق (م)', d3: 'الارتفاع (م)', icon: '▮' },
    beam: { d1: 'الطول (م)', d2: 'العرض (م)', d3: 'الارتفاع (م)', icon: '━' },
    footing: { d1: 'الطول (م)', d2: 'العرض (م)', d3: 'السُمك (م)', icon: '◼' },
  };

  const calculate = useCallback(() => {
    const d1 = parseFloat(dim1);
    const d2 = parseFloat(dim2);
    const d3 = parseFloat(dim3);
    const WF = parseFloat(wasteFactor);

    if (isNaN(d1) || isNaN(d2) || isNaN(d3) || d1 <= 0 || d2 <= 0 || d3 <= 0) {
      toast.error('يرجى إدخال جميع الأبعاد');
      return;
    }

    const rawVolume = d1 * d2 * d3;
    const volume = parseFloat((rawVolume * WF).toFixed(3));

    const mix = mixRatios[mixGrade];
    const totalParts = mix.c + mix.s + mix.g;
    const cementVolume = (mix.c / totalParts) * volume;
    const cementDensity = 1500; // kg/m³
    const cement = parseFloat((cementVolume * cementDensity).toFixed(1));
    const sand = parseFloat(((mix.s / totalParts) * volume * 1600).toFixed(1));
    const gravel = parseFloat(((mix.g / totalParts) * volume * 1700).toFixed(1));
    const water = parseFloat((cement * mix.w).toFixed(1));
    const bags = Math.ceil(cement / 50);

    setResult({ volume, cement, sand, gravel, water, bags });
    toast.success('تم حساب كميات الخرسانة');
  }, [dim1, dim2, dim3, mixGrade, wasteFactor]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#6366f1" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">كميات الخرسانة</h3>
            <p className="text-xs text-muted-foreground">الحجم ومكونات الخلطة الخرسانية</p>
          </div>
        </div>

        {/* Shape selector */}
        <div className="flex flex-wrap gap-2 mb-4">
          {(Object.keys(shapeLabels) as (typeof shape)[]).map((s) => (
            <button
              key={`shape-${s}`}
              onClick={() => setShape(s)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-all duration-200 ${shape === s ? 'sub-tab-active' : 'sub-tab-inactive'}`}
            >
              {s === 'slab' ? 'بلاطة' : s === 'column' ? 'عمود' : s === 'beam' ? 'جسر' : 'قاعدة'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">{shapeLabels[shape].d1}</label>
            <input type="number" step="0.01" value={dim1} onChange={(e) => setDim1(e.target.value)} placeholder="0.00" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">{shapeLabels[shape].d2}</label>
            <input type="number" step="0.01" value={dim2} onChange={(e) => setDim2(e.target.value)} placeholder="0.00" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">{shapeLabels[shape].d3}</label>
            <input type="number" step="0.01" value={dim3} onChange={(e) => setDim3(e.target.value)} placeholder="0.00" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">درجة الخرسانة</label>
            <select value={mixGrade} onChange={(e) => setMixGrade(e.target.value)} className="input-field">
              {Object.entries(mixRatios).map(([k, v]) => (
                <option key={`mix-${k}`} value={k}>{v.label}</option>
              ))}
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-semibold text-foreground mb-1.5">معامل الهدر</label>
            <input type="number" step="0.01" value={wasteFactor} onChange={(e) => setWasteFactor(e.target.value)} className="input-field" />
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب الكميات</button>
          <button onClick={() => { setDim1(''); setDim2(''); setDim3(''); setResult(null); }} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">مكونات الخلطة الخرسانية</h3>
        {result ? (
          <div className="space-y-3">
            <div className="result-box">
              <div className="text-sm text-muted-foreground mb-1">حجم الخرسانة</div>
              <div className="result-value">{result.volume} <span className="text-sm text-muted-foreground font-normal">م³</span></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الأسمنت</div>
                <div className="text-xl font-bold text-blue-400 tabular-nums">{result.cement} كغ</div>
                <div className="text-xs text-emerald-400 mt-1">{result.bags} كيس (50كغ)</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الرمل</div>
                <div className="text-xl font-bold text-amber-400 tabular-nums">{result.sand} كغ</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الحصى</div>
                <div className="text-xl font-bold text-purple-400 tabular-nums">{result.gravel} كغ</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الماء</div>
                <div className="text-xl font-bold text-cyan-400 tabular-nums">{result.water} لتر</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(99,102,241,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#6366f1" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل الأبعاد ودرجة الخرسانة لحساب المكونات</p>
          </div>
        )}
      </div>
    </div>
  );
}