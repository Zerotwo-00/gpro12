'use client';
import React, { useState, useEffect, useRef } from 'react';

interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const stats: Stat[] = [
  {
    id: 'stat-tools',
    value: 24,
    suffix: '+',
    label: 'أداة حسابية',
    color: 'from-blue-500/20 to-blue-600/10',
    icon: (
      <svg width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="4" y="4" width="7" height="7" rx="1" />
        <rect x="13" y="4" width="7" height="7" rx="1" />
        <rect x="4" y="13" width="7" height="7" rx="1" />
        <rect x="13" y="13" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'stat-conversions',
    value: 12,
    suffix: '',
    label: 'نوع تحويل هندسي',
    color: 'from-purple-500/20 to-purple-600/10',
    icon: (
      <svg width="28" height="28" fill="none" stroke="#6366f1" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'stat-laws',
    value: 30,
    suffix: '+',
    label: 'قانون هندسي مرجعي',
    color: 'from-emerald-500/20 to-emerald-600/10',
    icon: (
      <svg width="28" height="28" fill="none" stroke="#10b981" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'stat-users',
    value: 5000,
    suffix: '+',
    label: 'مهندس يستخدم المنصة',
    color: 'from-amber-500/20 to-amber-600/10',
    icon: (
      <svg width="28" height="28" fill="none" stroke="#f59e0b" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatCard({ stat, animate }: { stat: Stat; animate: boolean }) {
  const count = useCountUp(stat.value, 1500, animate);
  return (
    <div className={`glass-card bg-gradient-to-br ${stat.color} p-6 flex flex-col items-center gap-3 text-center hover:scale-105 transition-transform duration-300`}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.05)' }}>
        {stat.icon}
      </div>
      <div>
        <div className="text-3xl font-black text-white tabular-nums">
          {count.toLocaleString('ar-EG')}{stat.suffix}
        </div>
        <div className="text-sm text-muted-foreground mt-1 font-medium">{stat.label}</div>
      </div>
    </div>
  );
}

export default function StatsRow() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} animate={animate} />
      ))}
    </div>
  );
}