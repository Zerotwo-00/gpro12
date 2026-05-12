'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface AADTResult {
  designHourlyVolume: number;
  lanesRequired: number;
  capacityPerLane: number;
  vcRatio: number;
  los: string;
  losColor: string;
}

const LOS_TABLE = [
  { max: 0.35, level: 'A — تدفق حر ممتاز', color: '#10b981' },
  { max: 0.54, level: 'B — تدفق جيد', color: '#34d399' },
  { max: 0.77, level: 'C — تدفق مستقر', color: '#f59e0b' },
  { max: 0.90, level: 'D — تدفق متقارب من الاكتظاظ', color: '#f97316' },
  { max: 1.00, level: 'E — تدفق عند الطاقة القصوى', color: '#ef4444' },
  { max: Infinity, level: 'F — تدفق منهار (ازدحام)', color: '#991b1b' },
];

export default function AADTCalc() {
  const [aadt, setAadt] = useState('');
  const [kFactor, setKFactor] = useState('0.09');
  const [dFactor, setDFactor] = useState('0.55');
  const [phf, setPhf] = useState('0.92');
  const [roadType, setRoadType] = useState<'highway' | 'arterial' | 'collector'>('highway');
  const [result, setResult] = useState<AADTResult | null>(null);

  const capacityMap = { highway: 2200, arterial: 1800, collector: 1400 };

  const calculate = useCallback(() => {
    const AADT = parseFloat(aadt);
    const K = parseFloat(kFactor);
    const D = parseFloat(dFactor);
    const PHF = parseFloat(phf);

    if (!AADT || AADT <= 0) {
      toast.error('يرجى إدخال AADT صحيح');
      return;
    }

    const DHV = AADT * K;
    const DDHV = DHV * D;
    const capacityPerLane = capacityMap[roadType];
    const lanesFloat = DDHV / (capacityPerLane * PHF);
    const lanesRequired = Math.ceil(lanesFloat);
    const vcRatio = DDHV / (lanesRequired * capacityPerLane * PHF);

    const losEntry = LOS_TABLE.find((e) => vcRatio <= e.max) ?? LOS_TABLE[LOS_TABLE.length - 1];

    setResult({
      designHourlyVolume: Math.round(DDHV),
      lanesRequired,
      capacityPerLane,
      vcRatio: parseFloat(vcRatio.toFixed(3)),
      los: losEntry.level,
      losColor: losEntry.color,
    });
    toast.success('تم تحليل AADT');
  }, [aadt, kFactor, dFactor, phf, roadType]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#f59e0b" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 17H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v5" strokeLinecap="round" />
              <path d="M13 21l4-4 4 4M17 17v4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">AADT وعدد الحارات</h3>
            <p className="text-xs text-muted-foreground">تحليل الحجم المروري وتحديد عدد الحارات</p>
          </div>
        </div>

        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              AADT — المتوسط اليومي السنوي للحركة <span className="text-muted-foreground font-normal">سيارة/يوم</span>
            </label>
            <input type="number" value={aadt} onChange={(e) => setAadt(e.target.value)} placeholder="مثال: 25000" className="input-field" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                K-factor <span className="text-muted-foreground font-normal">(نسبة ساعة الذروة)</span>
              </label>
              <input type="number" step="0.01" value={kFactor} onChange={(e) => setKFactor(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                D-factor <span className="text-muted-foreground font-normal">(توزيع الاتجاه)</span>
              </label>
              <input type="number" step="0.01" value={dFactor} onChange={(e) => setDFactor(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                PHF <span className="text-muted-foreground font-normal">(معامل ساعة الذروة)</span>
              </label>
              <input type="number" step="0.01" value={phf} onChange={(e) => setPhf(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">نوع الطريق</label>
              <select value={roadType} onChange={(e) => setRoadType(e.target.value as typeof roadType)} className="input-field">
                <option value="highway">طريق سريع (Highway)</option>
                <option value="arterial">شارع رئيسي (Arterial)</option>
                <option value="collector">شارع جامع (Collector)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="formula-box mb-4 space-y-1">
          <div>{'DHV = AADT × K'}</div>
          <div>{'DDHV = DHV × D'}</div>
          <div>{'N = ⌈DDHV / (C × PHF)⌉'}</div>
          <div>{'V/C = DDHV / (N × C × PHF)'}</div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">تحليل الحجم المروري</button>
          <button onClick={() => { setAadt(''); setResult(null); }} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">نتائج التحليل المروري</h3>
        {result ? (
          <div className="space-y-3">
            <div className="result-box">
              <div className="text-sm text-muted-foreground mb-1">حجم ساعة التصميم (DDHV)</div>
              <div className="result-value">{result.designHourlyVolume.toLocaleString('ar-EG')} <span className="text-sm font-normal text-muted-foreground">سيارة/ساعة</span></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">عدد الحارات المطلوب</div>
                <div className="text-3xl font-black text-emerald-400 tabular-nums">{result.lanesRequired}</div>
                <div className="text-xs text-muted-foreground">حارة في كل اتجاه</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">نسبة V/C</div>
                <div className="text-2xl font-bold text-blue-400 tabular-nums">{result.vcRatio}</div>
              </div>
            </div>

            <div
              className="result-box"
              style={{ borderColor: result.losColor + '50', background: result.losColor + '10' }}
            >
              <div className="text-xs text-muted-foreground mb-1 font-semibold">مستوى الخدمة (LOS)</div>
              <div className="text-xl font-black" style={{ color: result.losColor }}>
                {result.los}
              </div>
            </div>

            <div className="glass-card p-3">
              <div className="text-xs text-muted-foreground font-semibold mb-2">طاقة الحارة الواحدة</div>
              <div className="text-base font-bold text-white">{result.capacityPerLane.toLocaleString('ar-EG')} سيارة/ساعة</div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(245,158,11,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#f59e0b" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل AADT لتحليل الحجم المروري وتحديد عدد الحارات</p>
          </div>
        )}
      </div>
    </div>
  );
}