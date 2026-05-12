'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface SuperResult {
  emax: number;
  eDesign: number;
  transitionLength: number;
  runoffLength: number;
  tangentRunout: number;
}

export default function SuperelevationCalc() {
  const [radius, setRadius] = useState('');
  const [speed, setSpeed] = useState('');
  const [lanes, setLanes] = useState('2');
  const [laneWidth, setLaneWidth] = useState('3.65');
  const [result, setResult] = useState<SuperResult | null>(null);

  const calculate = useCallback(() => {
    const R = parseFloat(radius);
    const V = parseFloat(speed);
    const n = parseInt(lanes);
    const w = parseFloat(laneWidth);

    if (!R || !V || R <= 0 || V <= 0) {
      toast.error('يرجى إدخال قيم صحيحة للمتغيرات');
      return;
    }

    // AASHTO superelevation method
    // emax typically 8% for rural highways
    const emax = 0.08;
    // Design superelevation: e = V² / (127 * R) - f_s  (simplified)
    // Side friction factor fs based on speed
    const fs = V <= 50 ? 0.18 : V <= 80 ? 0.14 : V <= 110 ? 0.11 : 0.09;
    const eCalc = (V * V) / (127 * R) - fs;
    const eDesign = Math.min(Math.max(eCalc, -0.02), emax);

    // Transition length based on AASHTO: L = (w * n * Δe) / (relative gradient)
    const relGrad = V <= 60 ? 0.005 : V <= 80 ? 0.004 : 0.0035;
    const deltaE = Math.abs(eDesign - (-0.02)); // from normal crown
    const transLength = Math.round((w * n * deltaE) / relGrad);
    const runoffLength = Math.round(transLength * 0.67);
    const tangentRunout = transLength - runoffLength;

    setResult({
      emax: emax * 100,
      eDesign: parseFloat((eDesign * 100).toFixed(2)),
      transitionLength: transLength,
      runoffLength: runoffLength,
      tangentRunout: tangentRunout,
    });
    toast.success('تم الحساب بنجاح');
  }, [radius, speed, lanes, laneWidth]);

  const reset = () => {
    setRadius(''); setSpeed(''); setLanes('2'); setLaneWidth('3.65'); setResult(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Card */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#3b82f6" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
              <path d="M12 8v4l3 3" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">الميل العرضي (Superelevation)</h3>
            <p className="text-xs text-muted-foreground">حساب ميل التصميم وأطوال الانتقال</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              نصف قطر المنحنى (R) <span className="text-muted-foreground font-normal">م</span>
            </label>
            <input
              type="number"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              placeholder="مثال: 300"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              السرعة التصميمية (V) <span className="text-muted-foreground font-normal">كم/ساعة</span>
            </label>
            <input
              type="number"
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
              placeholder="مثال: 80"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عدد الحارات</label>
            <select value={lanes} onChange={(e) => setLanes(e.target.value)} className="input-field">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              عرض الحارة <span className="text-muted-foreground font-normal">م</span>
            </label>
            <input
              type="number"
              step="0.05"
              value={laneWidth}
              onChange={(e) => setLaneWidth(e.target.value)}
              placeholder="3.65"
              className="input-field"
            />
          </div>
        </div>

        <div className="formula-box mb-4">
          {'e = V² / (127 × R) - fs'}
          <br />
          {'L_runoff = (w × n × Δe) / relGrad'}
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">
            احسب الميل العرضي
          </button>
          <button onClick={reset} className="btn-outline px-4 py-2.5">
            مسح
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">النتائج</h3>
        {result ? (
          <div className="space-y-3">
            <div className="result-box">
              <div className="text-sm text-muted-foreground mb-1">ميل التصميم (e Design)</div>
              <div className="result-value">{result.eDesign}%</div>
              <div className="text-xs text-muted-foreground mt-1">
                {result.eDesign > 0 ? '✓ ميل إيجابي نحو مركز المنحنى' : '⚠ ميل سلبي — راجع نصف القطر'}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الحد الأقصى للميل (e_max)</div>
                <div className="text-xl font-bold text-blue-400">{result.emax}%</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">طول الانتقال الكلي</div>
                <div className="text-xl font-bold text-blue-400">{result.transitionLength} م</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">طول Runoff</div>
                <div className="text-xl font-bold text-emerald-400">{result.runoffLength} م</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">طول Tangent Runout</div>
                <div className="text-xl font-bold text-purple-400">{result.tangentRunout} م</div>
              </div>
            </div>

            <div className="glass-card p-3 border-emerald-500/20">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="text-emerald-400 font-semibold">ملاحظة: </span>
                الحسابات وفق معايير AASHTO. تحقق من الحد الأقصى للميل حسب المواصفات المحلية.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(59,130,246,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل البيانات وانقر "احسب" لعرض النتائج</p>
          </div>
        )}
      </div>
    </div>
  );
}