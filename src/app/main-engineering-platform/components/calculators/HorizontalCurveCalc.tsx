'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface HCResult {
  T: number; // Tangent length
  L: number; // Curve length
  E: number; // External distance
  M: number; // Middle ordinate
  LC: number; // Long chord
  D: number; // Degree of curve
}

export default function HorizontalCurveCalc() {
  const [radius, setRadius] = useState('');
  const [delta, setDelta] = useState('');
  const [result, setResult] = useState<HCResult | null>(null);

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const calculate = useCallback(() => {
    const R = parseFloat(radius);
    const Δ = parseFloat(delta);

    if (!R || !Δ || R <= 0 || Δ <= 0 || Δ >= 360) {
      toast.error('يرجى إدخال قيم صحيحة (R > 0، 0 < Δ < 360)');
      return;
    }

    const halfDelta = toRad(Δ / 2);
    const T = R * Math.tan(halfDelta);
    const L = (Math.PI * R * Δ) / 180;
    const E = R * (1 / Math.cos(halfDelta) - 1);
    const M = R * (1 - Math.cos(halfDelta));
    const LC = 2 * R * Math.sin(halfDelta);
    const D = (5729.578 / R);

    setResult({
      T: parseFloat(T.toFixed(3)),
      L: parseFloat(L.toFixed(3)),
      E: parseFloat(E.toFixed(3)),
      M: parseFloat(M.toFixed(3)),
      LC: parseFloat(LC.toFixed(3)),
      D: parseFloat(D.toFixed(4)),
    });
    toast.success('تم حساب عناصر المنحنى');
  }, [radius, delta]);

  const elements = result
    ? [
        { label: 'طول الوتر (T)', value: result.T, unit: 'م', color: 'text-blue-400' },
        { label: 'طول المنحنى (L)', value: result.L, unit: 'م', color: 'text-emerald-400' },
        { label: 'المسافة الخارجية (E)', value: result.E, unit: 'م', color: 'text-purple-400' },
        { label: 'وسيط المنحنى (M)', value: result.M, unit: 'م', color: 'text-amber-400' },
        { label: 'الوتر الطويل (LC)', value: result.LC, unit: 'م', color: 'text-rose-400' },
        { label: 'درجة المنحنى (D)', value: result.D, unit: '°', color: 'text-cyan-400' },
      ]
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#6366f1" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10" strokeLinecap="round" />
              <path d="M12 12l5-5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">عناصر المنحنى الأفقي</h3>
            <p className="text-xs text-muted-foreground">T, L, E, M, LC, D</p>
          </div>
        </div>

        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              نصف القطر (R) <span className="text-muted-foreground font-normal">م</span>
            </label>
            <p className="text-xs text-muted-foreground mb-1.5">نصف قطر دائرة المنحنى الأفقي بالأمتار</p>
            <input
              type="number"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              placeholder="مثال: 500"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              زاوية الانعراج (Δ) <span className="text-muted-foreground font-normal">درجة</span>
            </label>
            <p className="text-xs text-muted-foreground mb-1.5">الزاوية الكلية للانعراج بالدرجات العشرية</p>
            <input
              type="number"
              step="0.001"
              value={delta}
              onChange={(e) => setDelta(e.target.value)}
              placeholder="مثال: 35.5"
              className="input-field"
            />
          </div>
        </div>

        <div className="formula-box mb-4 space-y-1">
          <div>{'T = R × tan(Δ/2)'}</div>
          <div>{'L = π × R × Δ / 180'}</div>
          <div>{'E = R × (1/cos(Δ/2) − 1)'}</div>
          <div>{'M = R × (1 − cos(Δ/2))'}</div>
          <div>{'LC = 2R × sin(Δ/2)'}</div>
          <div>{'D = 5729.578 / R'}</div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">
            احسب العناصر
          </button>
          <button
            onClick={() => { setRadius(''); setDelta(''); setResult(null); }}
            className="btn-outline px-4 py-2.5"
          >
            مسح
          </button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">عناصر المنحنى الأفقي</h3>
        {result ? (
          <>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {elements.map((el) => (
                <div key={`hc-el-${el.label}`} className="result-box">
                  <div className="text-xs text-muted-foreground mb-1">{el.label}</div>
                  <div className={`text-xl font-bold ${el.color} tabular-nums`}>
                    {el.value} <span className="text-sm font-normal text-muted-foreground">{el.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual diagram hint */}
            <div className="glass-card p-4 text-center">
              <svg width="100%" height="120" viewBox="0 0 300 120">
                {/* Tangent lines */}
                <line x1="20" y1="100" x2="120" y2="60" stroke="#60a5fa" strokeWidth="2" />
                <line x1="180" y1="60" x2="280" y2="100" stroke="#60a5fa" strokeWidth="2" />
                {/* Arc */}
                <path d="M120 60 Q150 20 180 60" fill="none" stroke="#a5b4fc" strokeWidth="2.5" />
                {/* Labels */}
                <text x="60" y="92" fill="#94a3b8" fontSize="10" textAnchor="middle">T = {result.T}م</text>
                <text x="240" y="92" fill="#94a3b8" fontSize="10" textAnchor="middle">T = {result.T}م</text>
                <text x="150" y="15" fill="#a5b4fc" fontSize="10" textAnchor="middle">L = {result.L}م</text>
                {/* PI point */}
                <circle cx="150" cy="60" r="3" fill="#f59e0b" />
                <text x="150" y="75" fill="#f59e0b" fontSize="9" textAnchor="middle">PI</text>
              </svg>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(99,102,241,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#6366f1" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل R وΔ لحساب جميع عناصر المنحنى</p>
          </div>
        )}
      </div>
    </div>
  );
}