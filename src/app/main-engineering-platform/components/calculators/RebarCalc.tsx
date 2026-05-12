'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface RebarItem {
  id: string;
  diameter: number;
  length: number;
  count: number;
}

interface RebarResult {
  totalLength: number;
  totalWeight: number;
  byDiameter: { dia: number; length: number; weight: number }[];
}

const REBAR_WEIGHTS: Record<number, number> = {
  8: 0.395, 10: 0.617, 12: 0.888, 14: 1.21, 16: 1.58,
  18: 2.0, 20: 2.47, 22: 2.98, 25: 3.85, 28: 4.83, 32: 6.31,
};

export default function RebarCalc() {
  const [items, setItems] = useState<RebarItem[]>([
    { id: 'rebar-001', diameter: 12, length: 6, count: 20 },
    { id: 'rebar-002', diameter: 16, length: 8, count: 15 },
  ]);
  const [result, setResult] = useState<RebarResult | null>(null);

  const addItem = () => {
    const newId = `rebar-${String(items.length + 1).padStart(3, '0')}`;
    setItems((prev) => [...prev, { id: newId, diameter: 12, length: 6, count: 1 }]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, field: keyof Omit<RebarItem, 'id'>, value: number) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  };

  const calculate = useCallback(() => {
    if (items.length === 0) { toast.error('أضف صنفاً واحداً على الأقل'); return; }

    const byDiaMap: Record<number, number> = {};
    items.forEach((item) => {
      const total = item.length * item.count;
      byDiaMap[item.diameter] = (byDiaMap[item.diameter] || 0) + total;
    });

    const byDiameter = Object.entries(byDiaMap).map(([dia, len]) => {
      const d = parseInt(dia);
      const wPerM = REBAR_WEIGHTS[d] ?? (d * d * 0.00617);
      return { dia: d, length: parseFloat(len.toFixed(2)), weight: parseFloat((len * wPerM).toFixed(2)) };
    });

    const totalLength = byDiameter.reduce((s, b) => s + b.length, 0);
    const totalWeight = byDiameter.reduce((s, b) => s + b.weight, 0);

    setResult({
      totalLength: parseFloat(totalLength.toFixed(2)),
      totalWeight: parseFloat(totalWeight.toFixed(2)),
      byDiameter,
    });
    toast.success('تم حساب كميات الحديد');
  }, [items]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(239,68,68,0.15)' }}>
              <svg width="20" height="20" fill="none" stroke="#ef4444" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M4 12h16M4 6h16M4 18h16" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">حديد التسليح</h3>
              <p className="text-xs text-muted-foreground">حساب الأطوال والأوزان حسب القطر</p>
            </div>
          </div>
          <button onClick={addItem} className="btn-outline px-3 py-1.5 text-sm flex items-center gap-1">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            إضافة
          </button>
        </div>

        <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
          {items.map((item, idx) => (
            <div key={item.id} className="glass-card p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-muted-foreground">صنف #{idx + 1}</span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">القطر (ملم)</label>
                  <select
                    value={item.diameter}
                    onChange={(e) => updateItem(item.id, 'diameter', parseInt(e.target.value))}
                    className="input-field text-sm py-1.5"
                  >
                    {Object.keys(REBAR_WEIGHTS).map((d) => (
                      <option key={`dia-${d}`} value={d}>Ø{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">الطول (م)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={item.length}
                    onChange={(e) => updateItem(item.id, 'length', parseFloat(e.target.value))}
                    className="input-field text-sm py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">العدد</label>
                  <input
                    type="number"
                    value={item.count}
                    onChange={(e) => updateItem(item.id, 'count', parseInt(e.target.value))}
                    className="input-field text-sm py-1.5"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="formula-box mb-4 space-y-1">
          <div>{'W = L_total × w/m  (كغ/م حسب القطر)'}</div>
          <div>{'w/m = d² × 0.00617  (للحديد الكربوني)'}</div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب الحديد</button>
          <button onClick={() => setResult(null)} className="btn-outline px-4 py-2.5">مسح النتائج</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">جدول الحديد</h3>
        {result ? (
          <div className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-right py-2 text-muted-foreground font-semibold">القطر</th>
                    <th className="text-right py-2 text-muted-foreground font-semibold">الطول الكلي (م)</th>
                    <th className="text-right py-2 text-muted-foreground font-semibold">الوزن (كغ)</th>
                  </tr>
                </thead>
                <tbody>
                  {result.byDiameter.map((row) => (
                    <tr key={`rebar-row-${row.dia}`} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-2.5 text-blue-400 font-bold">Ø{row.dia}</td>
                      <td className="py-2.5 tabular-nums">{row.length.toLocaleString('ar-EG')}</td>
                      <td className="py-2.5 text-emerald-400 font-bold tabular-nums">{row.weight.toLocaleString('ar-EG')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الطول الإجمالي</div>
                <div className="text-xl font-bold text-blue-400 tabular-nums">{result.totalLength.toLocaleString('ar-EG')} م</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الوزن الإجمالي</div>
                <div className="text-xl font-bold text-emerald-400 tabular-nums">{result.totalWeight.toLocaleString('ar-EG')} كغ</div>
              </div>
            </div>

            <div className="glass-card p-3">
              <div className="text-xs text-muted-foreground">
                <span className="text-amber-400 font-semibold">ملاحظة: </span>
                أضف 5-8% للوصلات والهدر عند الطلب الفعلي.
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(239,68,68,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#ef4444" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M4 12h16M4 6h16M4 18h16" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أضف أصناف الحديد واضغط احسب لعرض الجدول</p>
          </div>
        )}
      </div>
    </div>
  );
}