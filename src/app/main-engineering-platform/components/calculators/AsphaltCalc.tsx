'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface AsphaltLayer {
  id: string;
  name: string;
  thickness: number;
  density: number;
}

interface AsphaltResult {
  layers: { name: string; volume: number; weight: number }[];
  totalVolume: number;
  totalWeight: number;
  totalArea: number;
}

const defaultLayers: AsphaltLayer[] = [
  { id: 'layer-base', name: 'طبقة الأساس (Base Course)', thickness: 10, density: 2.3 },
  { id: 'layer-binder', name: 'طبقة الرابط (Binder Course)', thickness: 7, density: 2.35 },
  { id: 'layer-wearing', name: 'طبقة الرداء (Wearing Course)', thickness: 4, density: 2.4 },
];

export default function AsphaltCalc() {
  const [roadLength, setRoadLength] = useState('');
  const [roadWidth, setRoadWidth] = useState('');
  const [wasteFactor, setWasteFactor] = useState('1.05');
  const [layers, setLayers] = useState<AsphaltLayer[]>(defaultLayers);
  const [result, setResult] = useState<AsphaltResult | null>(null);

  const updateLayer = (id: string, field: 'thickness' | 'density', value: number) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  };

  const calculate = useCallback(() => {
    const L = parseFloat(roadLength);
    const W = parseFloat(roadWidth);
    const WF = parseFloat(wasteFactor);

    if (!L || !W || L <= 0 || W <= 0) {
      toast.error('يرجى إدخال طول وعرض الطريق');
      return;
    }

    const area = L * W;
    const layerResults = layers.map((layer) => {
      const thickness_m = layer.thickness / 100;
      const volume = area * thickness_m * WF;
      const weight = volume * layer.density;
      return { name: layer.name, volume: parseFloat(volume.toFixed(2)), weight: parseFloat(weight.toFixed(2)) };
    });

    setResult({
      layers: layerResults,
      totalVolume: parseFloat(layerResults.reduce((s, l) => s + l.volume, 0).toFixed(2)),
      totalWeight: parseFloat(layerResults.reduce((s, l) => s + l.weight, 0).toFixed(2)),
      totalArea: parseFloat(area.toFixed(2)),
    });
    toast.success('تم حساب كميات الأسفلت');
  }, [roadLength, roadWidth, wasteFactor, layers]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#3b82f6" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="2" y="14" width="20" height="6" rx="1" />
              <rect x="4" y="10" width="16" height="4" rx="1" />
              <rect x="6" y="7" width="12" height="3" rx="1" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">كميات الأسفلت</h3>
            <p className="text-xs text-muted-foreground">حساب الحجم والوزن لكل طبقة أسفلتية</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">طول الطريق <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" value={roadLength} onChange={(e) => setRoadLength(e.target.value)} placeholder="مثال: 1000" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عرض الرصف <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={roadWidth} onChange={(e) => setRoadWidth(e.target.value)} placeholder="مثال: 7.3" className="input-field" />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-semibold text-foreground mb-1.5">معامل الهدر</label>
            <input type="number" step="0.01" value={wasteFactor} onChange={(e) => setWasteFactor(e.target.value)} className="input-field" />
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm font-semibold text-foreground mb-2">طبقات الأسفلت</div>
          <div className="space-y-3">
            {layers.map((layer) => (
              <div key={layer.id} className="glass-card p-3">
                <div className="text-xs font-semibold text-primary mb-2">{layer.name}</div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">السُمك (سم)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={layer.thickness}
                      onChange={(e) => updateLayer(layer.id, 'thickness', parseFloat(e.target.value))}
                      className="input-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">الكثافة (طن/م³)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={layer.density}
                      onChange={(e) => updateLayer(layer.id, 'density', parseFloat(e.target.value))}
                      className="input-field text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="formula-box mb-4 space-y-1">
          <div>{'V_layer = L × W × t × WasteFactor'}</div>
          <div>{'Weight = V × ρ (طن)'}</div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب كميات الأسفلت</button>
          <button onClick={() => setResult(null)} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">نتائج كميات الأسفلت</h3>
        {result ? (
          <div className="space-y-3">
            <div className="result-box">
              <div className="text-sm text-muted-foreground mb-1">المساحة الإجمالية</div>
              <div className="result-value">{result.totalArea.toLocaleString('ar-EG')} <span className="text-sm text-muted-foreground font-normal">م²</span></div>
            </div>

            <div className="space-y-2">
              {result.layers.map((layer, i) => (
                <div key={`asphalt-res-${i}`} className="glass-card p-3 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-foreground">{layer.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{layer.volume} م³</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-400 tabular-nums">{layer.weight.toLocaleString('ar-EG')}</div>
                    <div className="text-xs text-muted-foreground">طن</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="result-box" style={{ borderColor: 'rgba(16,185,129,0.4)', background: 'rgba(16,185,129,0.08)' }}>
              <div className="text-sm text-muted-foreground mb-1">الوزن الإجمالي</div>
              <div className="result-value text-emerald-400">{result.totalWeight.toLocaleString('ar-EG')} <span className="text-sm text-muted-foreground font-normal">طن</span></div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(59,130,246,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="2" y="14" width="20" height="6" rx="1" />
                <rect x="4" y="10" width="16" height="4" rx="1" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل أبعاد الطريق لحساب كميات الأسفلت بطبقاتها</p>
          </div>
        )}
      </div>
    </div>
  );
}