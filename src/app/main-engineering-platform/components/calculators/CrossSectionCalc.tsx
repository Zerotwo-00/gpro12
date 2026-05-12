'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface CSResult {
  totalWidth: number;
  pavementWidth: number;
  shoulderWidth: number;
  medianWidth: number | null;
  slopeArea: number;
  totalROW: number;
}

export default function CrossSectionCalc() {
  const [numLanes, setNumLanes] = useState('4');
  const [laneW, setLaneW] = useState('3.65');
  const [shoulderW, setShoulderW] = useState('2.5');
  const [medianW, setMedianW] = useState('3.0');
  const [isSplit, setIsSplit] = useState(true);
  const [fillSlope, setFillSlope] = useState('2');
  const [fillHeight, setFillHeight] = useState('3');
  const [result, setResult] = useState<CSResult | null>(null);

  const calculate = useCallback(() => {
    const n = parseInt(numLanes);
    const lw = parseFloat(laneW);
    const sw = parseFloat(shoulderW);
    const mw = isSplit ? parseFloat(medianW) : 0;
    const fs = parseFloat(fillSlope);
    const fh = parseFloat(fillHeight);

    if (!n || !lw || !sw || n <= 0 || lw <= 0) {
      toast.error('يرجى إدخال قيم صحيحة');
      return;
    }

    const pavementWidth = n * lw;
    const totalWidth = pavementWidth + 2 * sw + (isSplit ? mw : 0);
    const slopeArea = 2 * (fh * (fs * fh + totalWidth / 2));
    const totalROW = totalWidth + 2 * (fs * fh) + 2 * 5; // 5m extra for ROW

    setResult({
      totalWidth: parseFloat(totalWidth.toFixed(2)),
      pavementWidth: parseFloat(pavementWidth.toFixed(2)),
      shoulderWidth: parseFloat((2 * sw).toFixed(2)),
      medianWidth: isSplit ? parseFloat(mw.toFixed(2)) : null,
      slopeArea: parseFloat(slopeArea.toFixed(2)),
      totalROW: parseFloat(totalROW.toFixed(2)),
    });
    toast.success('تم حساب المقطع العرضي');
  }, [numLanes, laneW, shoulderW, medianW, isSplit, fillSlope, fillHeight]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#10b981" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 12H20M4 12l4-4M4 12l4 4M20 12l-4-4M20 12l-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">المقطع العرضي النموذجي</h3>
            <p className="text-xs text-muted-foreground">حساب أبعاد المقطع العرضي للطريق</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عدد الحارات الكلي</label>
            <select value={numLanes} onChange={(e) => setNumLanes(e.target.value)} className="input-field">
              {['2','4','6','8'].map((v) => <option key={`lanes-${v}`} value={v}>{v} حارات</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عرض الحارة <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.05" value={laneW} onChange={(e) => setLaneW(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عرض الكتف <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={shoulderW} onChange={(e) => setShoulderW(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">ارتفاع الردم <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={fillHeight} onChange={(e) => setFillHeight(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">ميل الجانب (H:V)</label>
            <select value={fillSlope} onChange={(e) => setFillSlope(e.target.value)} className="input-field">
              <option value="1.5">1.5:1</option>
              <option value="2">2:1</option>
              <option value="3">3:1</option>
            </select>
          </div>
          <div className="flex flex-col justify-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <div
                className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${isSplit ? 'bg-primary' : 'bg-muted'}`}
                onClick={() => setIsSplit(!isSplit)}
              >
                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${isSplit ? 'right-0.5' : 'left-0.5'}`} />
              </div>
              <span className="text-sm font-semibold text-foreground">طريق مزدوج</span>
            </label>
            {isSplit && (
              <div className="mt-2">
                <label className="block text-xs text-muted-foreground mb-1">عرض الوسط (Median) م</label>
                <input type="number" step="0.5" value={medianW} onChange={(e) => setMedianW(e.target.value)} className="input-field" />
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب المقطع</button>
          <button onClick={() => setResult(null)} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">نتائج المقطع العرضي</h3>
        {result ? (
          <div className="space-y-3">
            {/* Cross section diagram */}
            <div className="glass-card p-3 mb-3">
              <svg width="100%" height="80" viewBox="0 0 300 80">
                <polygon points="10,70 50,30 250,30 290,70" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.5" />
                <rect x="60" y="30" width="180" height="10" fill="rgba(99,102,241,0.3)" stroke="#6366f1" strokeWidth="1" />
                {result.medianWidth && <rect x="135" y="30" width="30" height="10" fill="rgba(16,185,129,0.3)" stroke="#10b981" strokeWidth="1" />}
                <text x="150" y="22" fill="#94a3b8" fontSize="8" textAnchor="middle">عرض الرصف = {result.pavementWidth}م</text>
                <text x="30" y="58" fill="#60a5fa" fontSize="8" textAnchor="middle">كتف</text>
                <text x="270" y="58" fill="#60a5fa" fontSize="8" textAnchor="middle">كتف</text>
                <text x="150" y="70" fill="#64748b" fontSize="7" textAnchor="middle">حق الطريق الكلي ≈ {result.totalROW}م</text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">العرض الكلي للرصف</div>
                <div className="result-value">{result.totalWidth} <span className="text-sm text-muted-foreground font-normal">م</span></div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">عرض الأكتاف (جانبين)</div>
                <div className="text-xl font-bold text-emerald-400 tabular-nums">{result.shoulderWidth} م</div>
              </div>
              {result.medianWidth && (
                <div className="result-box">
                  <div className="text-xs text-muted-foreground mb-1">عرض الوسط (Median)</div>
                  <div className="text-xl font-bold text-purple-400 tabular-nums">{result.medianWidth} م</div>
                </div>
              )}
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">مساحة الجانبين (ردم)</div>
                <div className="text-xl font-bold text-amber-400 tabular-nums">{result.slopeArea} م²</div>
              </div>
              <div className="result-box col-span-2">
                <div className="text-xs text-muted-foreground mb-1">حق الطريق التقديري (ROW)</div>
                <div className="result-value text-cyan-400">{result.totalROW} <span className="text-sm text-muted-foreground font-normal">م</span></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(16,185,129,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#10b981" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M4 12H20" strokeLinecap="round" />
                <path d="M4 12l4-4M4 12l4 4" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">حدد أبعاد المقطع العرضي لحساب النتائج</p>
          </div>
        )}
      </div>
    </div>
  );
}