'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface PaintResult {
  netArea: number;
  totalArea: number;
  litersNeeded: number;
  cansNeeded: number;
  primeCoatLiters: number;
}

export default function PaintCalc() {
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [doors, setDoors] = useState('2');
  const [windows, setWindows] = useState('3');
  const [coats, setCoats] = useState('2');
  const [coverage, setCoverage] = useState('10');
  const [canSize, setCanSize] = useState('4');
  const [result, setResult] = useState<PaintResult | null>(null);

  const calculate = useCallback(() => {
    const L = parseFloat(length);
    const W = parseFloat(width);
    const H = parseFloat(height);
    const D = parseInt(doors);
    const Win = parseInt(windows);
    const C = parseInt(coats);
    const Cov = parseFloat(coverage);
    const Can = parseFloat(canSize);

    if (!L || !W || !H || L <= 0 || W <= 0 || H <= 0) {
      toast.error('يرجى إدخال أبعاد الغرفة');
      return;
    }

    const wallArea = 2 * (L + W) * H;
    const deductions = D * 2.0 + Win * 1.5; // average door 2m², window 1.5m²
    const netArea = Math.max(wallArea - deductions, 0);
    const totalArea = netArea * C;
    const litersNeeded = parseFloat((totalArea / Cov).toFixed(2));
    const cansNeeded = Math.ceil(litersNeeded / Can);
    const primeCoatLiters = parseFloat((netArea / (Cov * 1.2)).toFixed(2));

    setResult({ netArea: parseFloat(netArea.toFixed(2)), totalArea: parseFloat(totalArea.toFixed(2)), litersNeeded, cansNeeded, primeCoatLiters });
    toast.success('تم حساب كميات الدهان');
  }, [length, width, height, doors, windows, coats, coverage, canSize]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(168,85,247,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#a855f7" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 20l4-4 8-8 4 4-8 8-4-4z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 4l2 2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">كميات الدهان</h3>
            <p className="text-xs text-muted-foreground">حساب الدهان اللازم للجدران والأسطح</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">طول الغرفة <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={length} onChange={(e) => setLength(e.target.value)} placeholder="5.0" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عرض الغرفة <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="4.0" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">ارتفاع الجدار <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="3.0" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عدد الأبواب</label>
            <input type="number" value={doors} onChange={(e) => setDoors(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عدد النوافذ</label>
            <input type="number" value={windows} onChange={(e) => setWindows(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عدد الطبقات</label>
            <select value={coats} onChange={(e) => setCoats(e.target.value)} className="input-field">
              <option value="1">1 طبقة</option>
              <option value="2">2 طبقة</option>
              <option value="3">3 طبقات</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">تغطية اللتر <span className="text-muted-foreground font-normal">م²/لتر</span></label>
            <input type="number" step="0.5" value={coverage} onChange={(e) => setCoverage(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">حجم العبوة <span className="text-muted-foreground font-normal">لتر</span></label>
            <select value={canSize} onChange={(e) => setCanSize(e.target.value)} className="input-field">
              <option value="1">1 لتر</option>
              <option value="4">4 لتر</option>
              <option value="10">10 لتر</option>
              <option value="18">18 لتر</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب الدهان</button>
          <button onClick={() => { setLength(''); setWidth(''); setHeight(''); setResult(null); }} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">نتائج الدهان</h3>
        {result ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">المساحة الصافية</div>
                <div className="text-xl font-bold text-blue-400 tabular-nums">{result.netArea} م²</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">المساحة الكلية ({coats} طبقات)</div>
                <div className="text-xl font-bold text-purple-400 tabular-nums">{result.totalArea} م²</div>
              </div>
            </div>
            <div className="result-box">
              <div className="text-sm text-muted-foreground mb-1">كمية الدهان المطلوبة</div>
              <div className="result-value">{result.litersNeeded} <span className="text-sm text-muted-foreground font-normal">لتر</span></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">عدد العبوات ({canSize}L)</div>
                <div className="text-2xl font-black text-emerald-400 tabular-nums">{result.cansNeeded}</div>
                <div className="text-xs text-muted-foreground">عبوة</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">البرايمر (طبقة أساس)</div>
                <div className="text-xl font-bold text-amber-400 tabular-nums">{result.primeCoatLiters} لتر</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(168,85,247,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#a855f7" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M4 20l4-4 8-8 4 4-8 8-4-4z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل أبعاد الغرفة لحساب كميات الدهان</p>
          </div>
        )}
      </div>
    </div>
  );
}