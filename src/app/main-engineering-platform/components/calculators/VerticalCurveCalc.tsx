'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface VCResult {
  L: number;
  K: number;
  highLowPoint: number | null;
  highLowElev: number | null;
  elevAtStation: number | null;
}

export default function VerticalCurveCalc() {
  const [g1, setG1] = useState('');
  const [g2, setG2] = useState('');
  const [pviElev, setPviElev] = useState('');
  const [pviStation, setPviStation] = useState('');
  const [L, setL] = useState('');
  const [queryStation, setQueryStation] = useState('');
  const [result, setResult] = useState<VCResult | null>(null);
  const [mode, setMode] = useState<'design' | 'elevation'>('design');

  const calculate = useCallback(() => {
    const G1 = parseFloat(g1) / 100;
    const G2 = parseFloat(g2) / 100;
    const EPVI = parseFloat(pviElev);
    const SPVI = parseFloat(pviStation);
    const curveL = parseFloat(L);

    if (isNaN(G1) || isNaN(G2) || isNaN(EPVI) || isNaN(SPVI) || isNaN(curveL) || curveL <= 0) {
      toast.error('يرجى إدخال جميع البيانات بشكل صحيح');
      return;
    }

    const A = Math.abs(G2 - G1) * 100; // algebraic difference in %
    const K = curveL / A;

    // High/Low point
    let highLow: number | null = null;
    let highLowElev: number | null = null;
    if ((G1 > 0 && G2 < 0) || (G1 < 0 && G2 > 0)) {
      const x = (-G1 / (G2 - G1)) * curveL;
      highLow = parseFloat((SPVI - curveL / 2 + x).toFixed(3));
      const BVC_elev = EPVI - G1 * (curveL / 2);
      highLowElev = parseFloat((BVC_elev + G1 * x + ((G2 - G1) / (2 * curveL)) * x * x).toFixed(3));
    }

    // Elevation at query station
    let elevAtStation: number | null = null;
    const QS = parseFloat(queryStation);
    if (!isNaN(QS)) {
      const BVC = SPVI - curveL / 2;
      const x = QS - BVC;
      if (x >= 0 && x <= curveL) {
        const BVC_elev = EPVI - G1 * (curveL / 2);
        elevAtStation = parseFloat((BVC_elev + G1 * x + ((G2 - G1) / (2 * curveL)) * x * x).toFixed(3));
      }
    }

    setResult({ L: curveL, K: parseFloat(K.toFixed(2)), highLowPoint: highLow, highLowElev, elevAtStation });
    toast.success('تم الحساب');
  }, [g1, g2, pviElev, pviStation, L, queryStation]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#10b981" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 17l5-8 4 5 3-4 6 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">المنحنى الرأسي</h3>
            <p className="text-xs text-muted-foreground">طول المنحنى، K، منسوب نقطة</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              الميل الأول (G1) <span className="text-muted-foreground font-normal">%</span>
            </label>
            <input type="number" step="0.01" value={g1} onChange={(e) => setG1(e.target.value)} placeholder="مثال: +3.5" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              الميل الثاني (G2) <span className="text-muted-foreground font-normal">%</span>
            </label>
            <input type="number" step="0.01" value={g2} onChange={(e) => setG2(e.target.value)} placeholder="مثال: -2.0" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              منسوب PVI <span className="text-muted-foreground font-normal">م</span>
            </label>
            <input type="number" step="0.001" value={pviElev} onChange={(e) => setPviElev(e.target.value)} placeholder="مثال: 125.450" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              محطة PVI <span className="text-muted-foreground font-normal">م</span>
            </label>
            <input type="number" step="0.001" value={pviStation} onChange={(e) => setPviStation(e.target.value)} placeholder="مثال: 1500" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              طول المنحنى (L) <span className="text-muted-foreground font-normal">م</span>
            </label>
            <input type="number" step="1" value={L} onChange={(e) => setL(e.target.value)} placeholder="مثال: 200" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              محطة الاستعلام <span className="text-muted-foreground font-normal">اختياري</span>
            </label>
            <input type="number" step="0.001" value={queryStation} onChange={(e) => setQueryStation(e.target.value)} placeholder="مثال: 1450" className="input-field" />
          </div>
        </div>

        <div className="formula-box mb-4 space-y-1">
          <div>{'A = |G2 - G1|  (الفرق الجبري %)'}</div>
          <div>{'K = L / A'}</div>
          <div>{'E_x = E_BVC + G1·x + ((G2-G1)/(2L))·x²'}</div>
          <div>{'x_high/low = -G1·L / (G2-G1)'}</div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب المنحنى الرأسي</button>
          <button onClick={() => { setG1(''); setG2(''); setPviElev(''); setPviStation(''); setL(''); setQueryStation(''); setResult(null); }} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">النتائج</h3>
        {result ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">طول المنحنى (L)</div>
                <div className="result-value">{result.L} <span className="text-sm font-normal text-muted-foreground">م</span></div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">قيمة K</div>
                <div className="result-value text-emerald-400">{result.K}</div>
              </div>
            </div>

            {result.highLowPoint !== null && (
              <div className="result-box" style={{ borderColor: 'rgba(245,158,11,0.3)' }}>
                <div className="text-xs text-amber-400 mb-1 font-semibold">
                  {parseFloat(g1) > 0 && parseFloat(g2) < 0 ? '🔺 نقطة القمة (High Point)' : '🔻 نقطة القاع (Low Point)'}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-xs text-muted-foreground">المحطة</div>
                    <div className="text-lg font-bold text-amber-400 tabular-nums">{result.highLowPoint} م</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">المنسوب</div>
                    <div className="text-lg font-bold text-amber-400 tabular-nums">{result.highLowElev} م</div>
                  </div>
                </div>
              </div>
            )}

            {result.elevAtStation !== null && (
              <div className="result-box" style={{ borderColor: 'rgba(99,102,241,0.3)' }}>
                <div className="text-xs text-purple-400 mb-1 font-semibold">منسوب المحطة المحددة</div>
                <div className="result-value text-purple-400">{result.elevAtStation} <span className="text-sm font-normal text-muted-foreground">م</span></div>
              </div>
            )}

            <div className="glass-card p-3">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="text-blue-400 font-semibold">K-value: </span>
                قيمة K = {result.K} — تمثل طول المنحنى لكل 1% تغير في الميل. يستخدم للتحقق من متطلبات مسافة الرؤية.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(16,185,129,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#10b981" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M3 17l5-8 4 5 3-4 6 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل بيانات المنحنى الرأسي لحساب النتائج</p>
          </div>
        )}
      </div>
    </div>
  );
}