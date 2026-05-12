'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function PlatformPreview() {
  const router = useRouter();

  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-white mb-2">معاينة المنصة</h2>
        <p className="text-muted-foreground">واجهة احترافية مصممة للمهندسين</p>
      </div>
      <div className="glass-card-strong p-2 rounded-2xl glow-blue">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <div className="flex-1 mx-4 bg-white/5 rounded-md px-3 py-1 text-xs text-muted-foreground text-center">
            georoadpro.app/main
          </div>
        </div>

        {/* Simulated app UI */}
        <div className="p-4 space-y-3">
          {/* Header bar */}
          <div className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg" style={{ background: 'linear-gradient(135deg, #1d4ed8, #6366f1)' }} />
              <div className="w-24 h-3 rounded bg-white/20" />
            </div>
            <div className="flex gap-2">
              <div className="w-16 h-6 rounded-md" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.4), rgba(99,102,241,0.3))' }} />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            {['التصميم الهندسي', 'حساب الكميات', 'التحويلات', 'القوانين']?.map((tab, i) => (
              <div
                key={`preview-tab-${i}`}
                className="px-3 py-1.5 rounded-md text-xs font-medium"
                style={{
                  background: i === 0 ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)',
                  color: i === 0 ? '#60a5fa' : '#64748b',
                  borderBottom: i === 0 ? '2px solid #3b82f6' : '2px solid transparent',
                }}
              >
                {tab}
              </div>
            ))}
          </div>

          {/* Content area */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 space-y-3">
              {/* Form card */}
              <div className="bg-white/5 rounded-lg p-3 space-y-2">
                <div className="w-32 h-3 rounded bg-blue-400/30" />
                <div className="grid grid-cols-2 gap-2">
                  {[0, 1, 2, 3]?.map((i) => (
                    <div key={`form-row-${i}`} className="space-y-1">
                      <div className="w-16 h-2 rounded bg-white/15" />
                      <div className="h-7 rounded-md bg-white/8 border border-white/10" />
                    </div>
                  ))}
                </div>
                <div className="h-8 rounded-md mt-2" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.4), rgba(99,102,241,0.3))' }} />
              </div>

              {/* Results card */}
              <div className="bg-white/5 rounded-lg p-3">
                <div className="w-20 h-2.5 rounded bg-white/15 mb-2" />
                <div className="grid grid-cols-3 gap-2">
                  {[0, 1, 2]?.map((i) => (
                    <div key={`result-${i}`} className="bg-blue-500/10 rounded-md p-2 border border-blue-500/20">
                      <div className="w-8 h-2 rounded bg-blue-400/30 mb-1" />
                      <div className="w-12 h-4 rounded bg-blue-400/50" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Side panel */}
            <div className="space-y-2">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="w-16 h-2.5 rounded bg-white/15 mb-2" />
                {[0, 1, 2, 3]?.map((i) => (
                  <div key={`side-${i}`} className="flex justify-between items-center py-1.5 border-b border-white/5">
                    <div className="w-10 h-2 rounded bg-emerald-400/40" />
                    <div className="w-14 h-2 rounded bg-white/15" />
                  </div>
                ))}
              </div>
              <div className="bg-purple-500/10 rounded-lg p-2 border border-purple-500/20">
                <div className="w-12 h-2 rounded bg-purple-400/40 mb-1.5" />
                <div className="space-y-1">
                  {[0, 1]?.map((i) => (
                    <div key={`formula-${i}`} className="w-full h-2 rounded bg-purple-400/20" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center mt-6">
        <button
          onClick={() => router?.push('/main-engineering-platform')}
          className="btn-primary text-lg px-12 py-4"
        >
          انتقل إلى المنصة الكاملة
        </button>
      </div>
    </section>
  );
}