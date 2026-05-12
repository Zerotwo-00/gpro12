'use client';
import React, { useState } from 'react';

interface AngleResult {
  decimal: number;
  dms: string;
  rad: number;
  grad: number;
  mil: number;
}

export default function AngleConversion() {
  const [inputMode, setInputMode] = useState<'decimal' | 'dms'>('decimal');
  const [decValue, setDecValue] = useState('');
  const [deg, setDeg] = useState('');
  const [min, setMin] = useState('');
  const [sec, setSec] = useState('');
  const [result, setResult] = useState<AngleResult | null>(null);

  const convert = () => {
    let decimal: number;
    if (inputMode === 'decimal') {
      decimal = parseFloat(decValue);
      if (isNaN(decimal)) { setResult(null); return; }
    } else {
      const d = parseFloat(deg) || 0;
      const m = parseFloat(min) || 0;
      const s = parseFloat(sec) || 0;
      decimal = d + m / 60 + s / 3600;
    }

    const totalDeg = Math.abs(decimal);
    const d = Math.floor(totalDeg);
    const mFrac = (totalDeg - d) * 60;
    const m = Math.floor(mFrac);
    const s = (mFrac - m) * 60;
    const sign = decimal < 0 ? '-' : '';

    setResult({
      decimal: parseFloat(decimal.toFixed(8)),
      dms: `${sign}${d}° ${m}' ${s.toFixed(2)}"`,
      rad: parseFloat(((decimal * Math.PI) / 180).toFixed(8)),
      grad: parseFloat(((decimal * 400) / 360).toFixed(6)),
      mil: parseFloat(((decimal * 6400) / 360).toFixed(4)),
    });
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.15)' }}>
          <svg width="20" height="20" fill="none" stroke="#6366f1" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M21 21H3M21 21V3M3 21L21 3" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">تحويل الزوايا</h3>
          <p className="text-xs text-muted-foreground">درجة عشرية ↔ DMS ↔ Grad ↔ راديان</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {(['decimal', 'dms'] as const).map((m) => (
          <button
            key={`angle-mode-${m}`}
            onClick={() => { setInputMode(m); setResult(null); }}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${inputMode === m ? 'sub-tab-active' : 'sub-tab-inactive'}`}
          >
            {m === 'decimal' ? 'درجة عشرية' : 'DMS (د° د\' ث")'}
          </button>
        ))}
      </div>

      {inputMode === 'decimal' ? (
        <div className="mb-4">
          <label className="block text-sm font-semibold text-foreground mb-1.5">الزاوية بالدرجة العشرية</label>
          <input
            type="number"
            step="0.000001"
            value={decValue}
            onChange={(e) => { setDecValue(e.target.value); }}
            onBlur={convert}
            onKeyDown={(e) => e.key === 'Enter' && convert()}
            placeholder="مثال: 35.5833"
            className="input-field text-lg"
          />
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">الدرجات °</label>
            <input type="number" value={deg} onChange={(e) => setDeg(e.target.value)} onBlur={convert} placeholder="35" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">الدقائق '</label>
            <input type="number" value={min} onChange={(e) => setMin(e.target.value)} onBlur={convert} placeholder="35" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">الثواني "</label>
            <input type="number" step="0.01" value={sec} onChange={(e) => setSec(e.target.value)} onBlur={convert} placeholder="0.00" className="input-field" />
          </div>
        </div>
      )}

      <button onClick={convert} className="btn-primary w-full py-2.5 mb-4">تحويل الزاوية</button>

      {result ? (
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'درجة عشرية (DD)', value: result.decimal + '°', color: 'text-blue-400' },
            { label: 'DMS (D° M\' S")', value: result.dms, color: 'text-emerald-400' },
            { label: 'راديان (rad)', value: result.rad, color: 'text-purple-400' },
            { label: 'Grad / Gon', value: result.grad + ' grad', color: 'text-amber-400' },
            { label: 'Mil (NATO)', value: result.mil + ' mil', color: 'text-rose-400' },
          ].map((r) => (
            <div key={`angle-res-${r.label}`} className="result-box">
              <div className="text-xs text-muted-foreground mb-1">{r.label}</div>
              <div className={`font-bold ${r.color} tabular-nums text-sm break-all`}>{r.value}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-muted-foreground text-sm">
          أدخل الزاوية واضغط تحويل
        </div>
      )}
    </div>
  );
}