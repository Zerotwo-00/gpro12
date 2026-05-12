'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface EWResult {
  cutVolume: number;
  fillVolume: number;
  netVolume: number;
  compactedFill: number;
  surplusDeficit: string;
}

export default function EarthworkCalc() {
  const [method, setMethod] = useState<'prismatoid' | 'averageend'>('averageend');
  const [area1, setArea1] = useState('');
  const [area2, setArea2] = useState('');
  const [areaM, setAreaM] = useState('');
  const [length, setLength] = useState('');
  const [swellFactor, setSwellFactor] = useState('1.25');
  const [compactionFactor, setCompactionFactor] = useState('0.9');
  const [result, setResult] = useState<EWResult | null>(null);

  const calculate = useCallback(() => {
    const A1 = parseFloat(area1);
    const A2 = parseFloat(area2);
    const AM = parseFloat(areaM);
    const L = parseFloat(length);
    const SF = parseFloat(swellFactor);
    const CF = parseFloat(compactionFactor);

    if (isNaN(A1) || isNaN(A2) || isNaN(L) || L <= 0) {
      toast.error('يرجى إدخال القيم الأساسية');
      return;
    }

    let volume: number;
    if (method === 'averageend') {
      volume = ((A1 + A2) / 2) * L;
    } else {
      if (isNaN(AM)) { toast.error('أدخل مساحة المنتصف للطريقة البريزمائية'); return; }
      volume = (L / 6) * (A1 + 4 * AM + A2);
    }

    // Split into cut and fill based on sign of areas
    // Positive area = cut, negative = fill (simplified)
    const cutVol = volume > 0 ? volume : 0;
    const fillVol = volume < 0 ? Math.abs(volume) : 0;
    const compactedFill = fillVol / CF;
    const netVolume = cutVol - fillVol;

    setResult({
      cutVolume: parseFloat(cutVol.toFixed(2)),
      fillVolume: parseFloat(fillVol.toFixed(2)),
      netVolume: parseFloat(Math.abs(netVolume).toFixed(2)),
      compactedFill: parseFloat(compactedFill.toFixed(2)),
      surplusDeficit: netVolume > 0 ? 'فائض حفر — يُصدَّر' : netVolume < 0 ? 'عجز ردم — يُستورد' : 'متوازن',
    });
    toast.success('تم حساب الكميات الترابية');
  }, [area1, area2, areaM, length, swellFactor, compactionFactor, method]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#f59e0b" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 21h18M5 21V7l7-4 7 4v14" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 21V12h6v9" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">حجم أعمال التربة</h3>
            <p className="text-xs text-muted-foreground">حفر وردم — طريقة نهاية المساحة أو البريزمائية</p>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          {(['averageend', 'prismatoid'] as const).map((m) => (
            <button
              key={`ew-method-${m}`}
              onClick={() => setMethod(m)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 ${method === m ? 'sub-tab-active' : 'sub-tab-inactive'}`}
            >
              {m === 'averageend' ? 'متوسط المساحتين' : 'البريزمائية'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">مساحة المقطع A1 <span className="text-muted-foreground font-normal">م²</span></label>
            <input type="number" step="0.01" value={area1} onChange={(e) => setArea1(e.target.value)} placeholder="مثال: 45.5" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">مساحة المقطع A2 <span className="text-muted-foreground font-normal">م²</span></label>
            <input type="number" step="0.01" value={area2} onChange={(e) => setArea2(e.target.value)} placeholder="مثال: 52.3" className="input-field" />
          </div>
          {method === 'prismatoid' && (
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-foreground mb-1.5">مساحة المنتصف Am <span className="text-muted-foreground font-normal">م²</span></label>
              <input type="number" step="0.01" value={areaM} onChange={(e) => setAreaM(e.target.value)} placeholder="مثال: 48.8" className="input-field" />
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">الطول (L) <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={length} onChange={(e) => setLength(e.target.value)} placeholder="مثال: 20" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">معامل الانتفاخ</label>
            <input type="number" step="0.01" value={swellFactor} onChange={(e) => setSwellFactor(e.target.value)} className="input-field" />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-semibold text-foreground mb-1.5">معامل الدمك</label>
            <input type="number" step="0.01" value={compactionFactor} onChange={(e) => setCompactionFactor(e.target.value)} className="input-field" />
          </div>
        </div>

        <div className="formula-box mb-4 space-y-1">
          {method === 'averageend'
            ? <div>{'V = ((A1 + A2) / 2) × L'}</div>
            : <div>{'V = (L/6) × (A1 + 4Am + A2)'}</div>
          }
          <div>{'V_compacted = V_fill / CF'}</div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب الكميات</button>
          <button onClick={() => { setArea1(''); setArea2(''); setAreaM(''); setLength(''); setResult(null); }} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">نتائج الكميات الترابية</h3>
        {result ? (
          <div className="space-y-3">
            <div className="result-box">
              <div className="text-sm text-muted-foreground mb-1">حجم الحفر</div>
              <div className="result-value">{result.cutVolume.toLocaleString('ar-EG')} <span className="text-sm text-muted-foreground font-normal">م³</span></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">حجم الردم</div>
                <div className="text-xl font-bold text-emerald-400 tabular-nums">{result.fillVolume} م³</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">ردم مدموك</div>
                <div className="text-xl font-bold text-purple-400 tabular-nums">{result.compactedFill} م³</div>
              </div>
            </div>
            <div
              className="result-box"
              style={{
                borderColor: result.netVolume > 0 ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)',
                borderColor: result.netVolume > 0 ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)',
              }}
            >
              <div className="text-xs text-muted-foreground mb-1 font-semibold">الحالة النهائية</div>
              <div className={`text-xl font-black ${result.netVolume > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                {result.surplusDeficit}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                الصافي: {result.netVolume.toLocaleString('ar-EG')} م³
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(245,158,11,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#f59e0b" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M3 21h18M5 21V7l7-4 7 4v14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل مساحات المقاطع والطول لحساب الكميات الترابية</p>
          </div>
        )}
      </div>
    </div>
  );
}