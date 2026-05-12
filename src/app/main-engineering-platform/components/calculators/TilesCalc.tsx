'use client';
import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface TilesResult {
  roomArea: number;
  tilesNeeded: number;
  boxesNeeded: number;
  groutKg: number;
  adhesiveKg: number;
}

export default function TilesCalc() {
  const [roomLength, setRoomLength] = useState('');
  const [roomWidth, setRoomWidth] = useState('');
  const [tileSize, setTileSize] = useState('60x60');
  const [wastePct, setWastePct] = useState('10');
  const [tilesPerBox, setTilesPerBox] = useState('4');
  const [jointWidth, setJointWidth] = useState('3');
  const [result, setResult] = useState<TilesResult | null>(null);

  const tileSizes: Record<string, { w: number; h: number }> = {
    '30x30': { w: 0.3, h: 0.3 },
    '40x40': { w: 0.4, h: 0.4 },
    '60x60': { w: 0.6, h: 0.6 },
    '80x80': { w: 0.8, h: 0.8 },
    '100x100': { w: 1.0, h: 1.0 },
    '30x60': { w: 0.3, h: 0.6 },
    '60x120': { w: 0.6, h: 1.2 },
  };

  const calculate = useCallback(() => {
    const RL = parseFloat(roomLength);
    const RW = parseFloat(roomWidth);
    const WP = parseFloat(wastePct) / 100;
    const TPB = parseInt(tilesPerBox);
    const JW = parseFloat(jointWidth) / 1000;
    const tile = tileSizes[tileSize];

    if (!RL || !RW || RL <= 0 || RW <= 0) {
      toast.error('يرجى إدخال أبعاد الغرفة');
      return;
    }

    const roomArea = RL * RW;
    const tileArea = (tile.w + JW) * (tile.h + JW);
    const rawTiles = roomArea / tileArea;
    const tilesNeeded = Math.ceil(rawTiles * (1 + WP));
    const boxesNeeded = Math.ceil(tilesNeeded / TPB);

    // Grout: approx 1.5 kg/m² for 3mm joints
    const groutKg = parseFloat((roomArea * 1.5 * (JW / 0.003)).toFixed(1));
    // Adhesive: approx 5 kg/m²
    const adhesiveKg = parseFloat((roomArea * 5 * (1 + WP)).toFixed(1));

    setResult({ roomArea: parseFloat(roomArea.toFixed(2)), tilesNeeded, boxesNeeded, groutKg, adhesiveKg });
    toast.success('تم حساب كميات البلاط');
  }, [roomLength, roomWidth, tileSize, wastePct, tilesPerBox, jointWidth]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(20,184,166,0.15)' }}>
            <svg width="20" height="20" fill="none" stroke="#14b8a6" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="3" width="8" height="8" rx="1" />
              <rect x="13" y="3" width="8" height="8" rx="1" />
              <rect x="3" y="13" width="8" height="8" rx="1" />
              <rect x="13" y="13" width="8" height="8" rx="1" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">كميات البلاط</h3>
            <p className="text-xs text-muted-foreground">عدد القطع والصناديق والمواد المساعدة</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">طول الغرفة <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={roomLength} onChange={(e) => setRoomLength(e.target.value)} placeholder="5.0" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عرض الغرفة <span className="text-muted-foreground font-normal">م</span></label>
            <input type="number" step="0.1" value={roomWidth} onChange={(e) => setRoomWidth(e.target.value)} placeholder="4.0" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">مقاس البلاطة <span className="text-muted-foreground font-normal">سم</span></label>
            <select value={tileSize} onChange={(e) => setTileSize(e.target.value)} className="input-field">
              {Object.keys(tileSizes).map((s) => (
                <option key={`tile-${s}`} value={s}>{s} سم</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">نسبة الهدر <span className="text-muted-foreground font-normal">%</span></label>
            <input type="number" step="1" value={wastePct} onChange={(e) => setWastePct(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">قطع في الصندوق</label>
            <input type="number" value={tilesPerBox} onChange={(e) => setTilesPerBox(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">عرض الفاصل <span className="text-muted-foreground font-normal">ملم</span></label>
            <input type="number" step="0.5" value={jointWidth} onChange={(e) => setJointWidth(e.target.value)} className="input-field" />
          </div>
        </div>

        <div className="formula-box mb-4 space-y-1">
          <div>{'N = (L×W) / (tile_area) × (1 + waste%)'}</div>
          <div>{'Boxes = ⌈N / tiles_per_box⌉'}</div>
        </div>

        <div className="flex gap-3">
          <button onClick={calculate} className="btn-primary flex-1 py-2.5">احسب البلاط</button>
          <button onClick={() => { setRoomLength(''); setRoomWidth(''); setResult(null); }} className="btn-outline px-4 py-2.5">مسح</button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">نتائج البلاط</h3>
        {result ? (
          <div className="space-y-3">
            <div className="result-box">
              <div className="text-sm text-muted-foreground mb-1">مساحة الغرفة</div>
              <div className="result-value">{result.roomArea} <span className="text-sm text-muted-foreground font-normal">م²</span></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">عدد البلاطات</div>
                <div className="text-2xl font-black text-teal-400 tabular-nums">{result.tilesNeeded.toLocaleString('ar-EG')}</div>
                <div className="text-xs text-muted-foreground">قطعة</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">عدد الصناديق</div>
                <div className="text-2xl font-black text-blue-400 tabular-nums">{result.boxesNeeded}</div>
                <div className="text-xs text-muted-foreground">صندوق</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">الروبة (Grout)</div>
                <div className="text-xl font-bold text-amber-400 tabular-nums">{result.groutKg} كغ</div>
              </div>
              <div className="result-box">
                <div className="text-xs text-muted-foreground mb-1">لاصق البلاط</div>
                <div className="text-xl font-bold text-purple-400 tabular-nums">{result.adhesiveKg} كغ</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(20,184,166,0.1)' }}>
              <svg width="28" height="28" fill="none" stroke="#14b8a6" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="3" y="3" width="8" height="8" rx="1" />
                <rect x="13" y="3" width="8" height="8" rx="1" />
                <rect x="3" y="13" width="8" height="8" rx="1" />
                <rect x="13" y="13" width="8" height="8" rx="1" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">أدخل أبعاد الغرفة ومقاس البلاطة لحساب الكميات</p>
          </div>
        )}
      </div>
    </div>
  );
}