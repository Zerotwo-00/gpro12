'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

const features = [
  {
    id: 'feat-design',
    icon: (
      <svg width="32" height="32" fill="none" stroke="#3b82f6" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'التصميم الهندسي',
    desc: 'حساب الميل العرضي Superelevation، عناصر المنحنى الأفقي والرأسي، AADT وعدد الحارات، المقطع العرضي النموذجي',
    items: ['الميل العرضي (Superelevation)', 'عناصر المنحنى الأفقي', 'المنحنى الرأسي ومنسوب النقاط', 'AADT وعدد الحارات', 'المقطع العرضي'],
    color: 'from-blue-500/15 to-blue-600/5',
    borderColor: 'rgba(59,130,246,0.3)',
    tab: 'design',
  },
  {
    id: 'feat-quantities',
    icon: (
      <svg width="32" height="32" fill="none" stroke="#10b981" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9 7H6a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3M9 7h6l2-4h-8L9 7zM9 7v10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 13h4M13 17h4" strokeLinecap="round" />
      </svg>
    ),
    title: 'حساب الكميات',
    desc: 'حجم أعمال التربة، كميات الأسفلت بطبقاتها، الخرسانة، حديد التسليح، الدهان والبلاط',
    items: ['حجم أعمال التربة (حفر/ردم)', 'كميات الأسفلت', 'الخرسانة', 'حديد التسليح', 'الدهان والبلاط'],
    color: 'from-emerald-500/15 to-emerald-600/5',
    borderColor: 'rgba(16,185,129,0.3)',
    tab: 'quantities',
  },
  {
    id: 'feat-conversions',
    icon: (
      <svg width="32" height="32" fill="none" stroke="#6366f1" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'التحويلات الهندسية',
    desc: 'تحويل وحدات المساحة، الزوايا إلى DMS وGrad، وحدات الأطوال، وحدات السرعة',
    items: ['تحويل المساحات', 'الزوايا ← DMS / Grad', 'تحويل الأطوال', 'تحويل السرعة'],
    color: 'from-purple-500/15 to-purple-600/5',
    borderColor: 'rgba(99,102,241,0.3)',
    tab: 'conversions',
  },
  {
    id: 'feat-laws',
    icon: (
      <svg width="32" height="32" fill="none" stroke="#f59e0b" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" />
      </svg>
    ),
    title: 'القوانين الهندسية',
    desc: 'مرجع شامل للقوانين الهندسية المستخدمة في تصميم الطرق والمساحة وحساب الكميات',
    items: ['قوانين المنحنيات الأفقية', 'قوانين المنحنيات الرأسية', 'قوانين المساحة', 'قوانين الكميات', 'قوانين المساحة الطبوغرافية'],
    color: 'from-amber-500/15 to-amber-600/5',
    borderColor: 'rgba(245,158,11,0.3)',
    tab: 'laws',
  },
];

export default function FeaturesGrid() {
  const router = useRouter();

  return (
    <section id="features-section" className="mb-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
          أقسام{' '}
          <span className="gradient-text">المنصة</span>
        </h2>
        <p className="text-muted-foreground text-lg">أربعة أقسام متخصصة تغطي كل احتياجات المهندس</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features?.map((f) => (
          <div
            key={f?.id}
            className="glass-card-strong p-6 cursor-pointer hover:scale-[1.02] transition-all duration-300 group"
            style={{ borderColor: f?.borderColor, background: `linear-gradient(135deg, ${f?.color?.split(' ')?.[0]?.replace('from-', '')}, transparent)` }}
            onClick={() => router?.push(`/main-engineering-platform?tab=${f?.tab}`)}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${f?.borderColor}` }}
              >
                {f?.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{f?.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f?.desc}</p>
              </div>
            </div>

            <ul className="space-y-1.5">
              {f?.items?.map((item) => (
                <li key={`${f?.id}-${item}`} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-1 text-primary text-sm font-semibold group-hover:gap-2 transition-all">
              <span>فتح القسم</span>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}