'use client';
import React, { useState } from 'react';

interface LawCard {
  id: string;
  category: string;
  title: string;
  formula: string;
  variables: string[];
  notes: string;
  color: string;
  borderColor: string;
}

const laws: LawCard[] = [
  // Horizontal Curves
  {
    id: 'law-hc-tangent',
    category: 'المنحنيات الأفقية',
    title: 'طول الوتر (Tangent Length)',
    formula: 'T = R × tan(Δ/2)',
    variables: ['R = نصف القطر (م)', 'Δ = زاوية الانعراج (°)'],
    notes: 'المسافة من نقطة التقاطع PI إلى نقطة بداية أو نهاية المنحنى',
    color: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
  },
  {
    id: 'law-hc-length',
    category: 'المنحنيات الأفقية',
    title: 'طول المنحنى (Curve Length)',
    formula: 'L = π × R × Δ / 180',
    variables: ['R = نصف القطر (م)', 'Δ = زاوية الانعراج (°)'],
    notes: 'الطول الفعلي على طول قوس الدائرة',
    color: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
  },
  {
    id: 'law-hc-external',
    category: 'المنحنيات الأفقية',
    title: 'المسافة الخارجية (External Distance)',
    formula: 'E = R × (1/cos(Δ/2) - 1)',
    variables: ['R = نصف القطر (م)', 'Δ = زاوية الانعراف'],
    notes: 'المسافة من PI إلى منتصف المنحنى',
    color: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
  },
  {
    id: 'law-hc-middle',
    category: 'المنحنيات الأفقية',
    title: 'وسيط المنحنى (Middle Ordinate)',
    formula: 'M = R × (1 - cos(Δ/2))',
    variables: ['R = نصف القطر (م)', 'Δ = زاوية الانعراج (°)'],
    notes: 'المسافة من منتصف الوتر الطويل إلى منتصف المنحنى',
    color: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
  },
  {
    id: 'law-hc-chord',
    category: 'المنحنيات الأفقية',
    title: 'الوتر الطويل (Long Chord)',
    formula: 'LC = 2R × sin(Δ/2)',
    variables: ['R = نصف القطر (م)', 'Δ = زاوية الانعراج (°)'],
    notes: 'الخط المستقيم بين نقطتي بداية ونهاية المنحنى',
    color: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
  },
  {
    id: 'law-hc-degree',
    category: 'المنحنيات الأفقية',
    title: 'درجة المنحنى (Degree of Curve)',
    formula: 'D = 5729.578 / R',
    variables: ['R = نصف القطر (م)'],
    notes: 'الزاوية المركزية لقوس طوله 30م (طريقة القوس)',
    color: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
  },
  // Vertical Curves
  {
    id: 'law-vc-elev',
    category: 'المنحنيات الرأسية',
    title: 'منسوب نقطة على المنحنى',
    formula: 'E_x = E_BVC + G1·x + ((G2-G1)/(2L))·x²',
    variables: ['E_BVC = منسوب بداية المنحنى', 'G1, G2 = الميلان (%)', 'L = طول المنحنى', 'x = المسافة من BVC'],
    notes: 'معادلة المنحنى الرأسي المكافئي (Parabolic)',
    color: 'rgba(16,185,129,0.08)',
    borderColor: 'rgba(16,185,129,0.25)',
  },
  {
    id: 'law-vc-k',
    category: 'المنحنيات الرأسية',
    title: 'قيمة K (Rate of Change)',
    formula: 'K = L / |G2 - G1|',
    variables: ['L = طول المنحنى (م)', 'G1, G2 = الميلان (%)'],
    notes: 'طول المنحنى لكل 1% تغيير في الميل — يستخدم للتحقق من مسافة الرؤية',
    color: 'rgba(16,185,129,0.08)',
    borderColor: 'rgba(16,185,129,0.25)',
  },
  {
    id: 'law-vc-highlow',
    category: 'المنحنيات الرأسية',
    title: 'موقع نقطة القمة/القاع',
    formula: 'x_HL = -G1 × L / (G2 - G1)',
    variables: ['G1 = الميل الأول (%)', 'G2 = الميل الثاني (%)', 'L = طول المنحنى'],
    notes: 'تستخدم لإيجاد موقع نقطة القمة (Crest) أو القاع (Sag)',
    color: 'rgba(16,185,129,0.08)',
    borderColor: 'rgba(16,185,129,0.25)',
  },
  // Superelevation
  {
    id: 'law-super-e',
    category: 'الميل العرضي',
    title: 'معادلة الميل العرضي',
    formula: 'e = V² / (127 × R) - fs',
    variables: ['V = السرعة التصميمية (كم/س)', 'R = نصف القطر (م)', 'fs = معامل الاحتكاك الجانبي'],
    notes: 'وفق AASHTO — emax = 8% للطرق الريفية',
    color: 'rgba(245,158,11,0.08)',
    borderColor: 'rgba(245,158,11,0.25)',
  },
  {
    id: 'law-super-runoff',
    category: 'الميل العرضي',
    title: 'طول Superelevation Runoff',
    formula: 'L_r = (w × n × Δe) / RelGrad',
    variables: ['w = عرض الحارة (م)', 'n = عدد الحارات', 'Δe = الفرق في الميل', 'RelGrad = الانحدار النسبي'],
    notes: 'طول الانتقال من الميل الطبيعي إلى ميل التصميم',
    color: 'rgba(245,158,11,0.08)',
    borderColor: 'rgba(245,158,11,0.25)',
  },
  // Earthwork
  {
    id: 'law-ew-avg',
    category: 'الكميات الترابية',
    title: 'طريقة متوسط المساحتين',
    formula: 'V = ((A1 + A2) / 2) × L',
    variables: ['A1, A2 = مساحتا المقطعين (م²)', 'L = المسافة بينهما (م)'],
    notes: 'الطريقة الأكثر استخداماً في التصميم الأولي',
    color: 'rgba(239,68,68,0.08)',
    borderColor: 'rgba(239,68,68,0.25)',
  },
  {
    id: 'law-ew-prismatoid',
    category: 'الكميات الترابية',
    title: 'الطريقة البريزمائية (Prismatoid)',
    formula: 'V = (L/6) × (A1 + 4Am + A2)',
    variables: ['A1, A2 = مساحتا الطرفين', 'Am = مساحة المنتصف', 'L = الطول'],
    notes: 'أدق من متوسط المساحتين — تستخدم عند تغيير شكل المقطع',
    color: 'rgba(239,68,68,0.08)',
    borderColor: 'rgba(239,68,68,0.25)',
  },
  // Surveying
  {
    id: 'law-survey-area-coord',
    category: 'المساحة والمسح',
    title: 'مساحة المضلع بالإحداثيات',
    formula: 'A = |Σ(xi × yi+1 - xi+1 × yi)| / 2',
    variables: ['xi, yi = إحداثيات النقطة i', 'xi+1, yi+1 = إحداثيات النقطة التالية'],
    notes: 'قانون الرباط (Shoelace Formula) — صحيح لأي مضلع',
    color: 'rgba(99,102,241,0.08)',
    borderColor: 'rgba(99,102,241,0.25)',
  },
  {
    id: 'law-survey-bearing',
    category: 'المساحة والمسح',
    title: 'الاتجاه الزيمتي (Azimuth)',
    formula: 'Az_BC = Az_AB + 180° ± β',
    variables: ['Az_AB = أزيموت الخط السابق', 'β = الزاوية المقاسة'],
    notes: '+ للزوايا اليسرى، - للزوايا اليمنى',
    color: 'rgba(99,102,241,0.08)',
    borderColor: 'rgba(99,102,241,0.25)',
  },
  {
    id: 'law-survey-traverse',
    category: 'المساحة والمسح',
    title: 'إغلاق الإحداثيات (Traverse)',
    formula: 'ΔN = d × cos(Az)  ΔE = d × sin(Az)',
    variables: ['d = طول الضلع (م)', 'Az = الأزيموت (°)'],
    notes: 'Σ ΔN = 0 و Σ ΔE = 0 للمضلع المغلق المثالي',
    color: 'rgba(99,102,241,0.08)',
    borderColor: 'rgba(99,102,241,0.25)',
  },
  {
    id: 'law-traffic-aadt',
    category: 'الهندسة المرورية',
    title: 'حجم ساعة التصميم',
    formula: 'DDHV = AADT × K × D',
    variables: ['K = معامل ساعة الذروة (~0.09)', 'D = معامل توزيع الاتجاه (~0.55)'],
    notes: 'يستخدم لتحديد عدد الحارات ومستوى الخدمة',
    color: 'rgba(20,184,166,0.08)',
    borderColor: 'rgba(20,184,166,0.25)',
  },
  {
    id: 'law-traffic-vc',
    category: 'الهندسة المرورية',
    title: 'نسبة الحجم إلى الطاقة',
    formula: 'V/C = DDHV / (N × c × PHF)',
    variables: ['N = عدد الحارات', 'c = طاقة الحارة (سيارة/ساعة)', 'PHF = معامل ساعة الذروة'],
    notes: 'V/C < 1 للتشغيل الطبيعي — يحدد مستوى الخدمة LOS',
    color: 'rgba(20,184,166,0.08)',
    borderColor: 'rgba(20,184,166,0.25)',
  },
  {
    id: 'law-rebar-weight',
    category: 'الكميات الإنشائية',
    title: 'وزن حديد التسليح',
    formula: 'w = d² × 0.00617  (كغ/م)',
    variables: ['d = قطر الحديد (ملم)'],
    notes: 'للحديد الكربوني — كثافة 7850 كغ/م³',
    color: 'rgba(168,85,247,0.08)',
    borderColor: 'rgba(168,85,247,0.25)',
  },
  {
    id: 'law-concrete-mix',
    category: 'الكميات الإنشائية',
    title: 'نسبة الخلط الخرسانية',
    formula: 'B250: 1 : 2 : 4  (أسمنت : رمل : حصى)',
    variables: ['نسبة الماء/أسمنت = 0.50', 'كثافة الأسمنت = 1500 كغ/م³'],
    notes: 'B250 هي الأكثر استخداماً في أعمال الطرق والجسور',
    color: 'rgba(168,85,247,0.08)',
    borderColor: 'rgba(168,85,247,0.25)',
  },
];

const categories = [...new Set(laws.map((l) => l.category))];

export default function LawsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = laws.filter((law) => {
    const matchCat = activeCategory === 'all' || law.category === activeCategory;
    const matchSearch =
      search === '' ||
      law.title.includes(search) ||
      law.formula.includes(search) ||
      law.category.includes(search);
    return matchCat && matchSearch;
  });

  return (
    <div>
      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث عن قانون..."
            className="input-field pr-10"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          key="cat-all"
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${activeCategory === 'all' ? 'sub-tab-active' : 'sub-tab-inactive'}`}
        >
          الكل ({laws.length})
        </button>
        {categories.map((cat) => (
          <button
            key={`cat-${cat}`}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${activeCategory === cat ? 'sub-tab-active' : 'sub-tab-inactive'}`}
          >
            {cat} ({laws.filter((l) => l.category === cat).length})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(59,130,246,0.1)' }}>
            <svg width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
          </div>
          <p>لا توجد قوانين تطابق البحث</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((law) => (
            <div
              key={law.id}
              className="law-card"
              style={{ background: law.color, borderColor: law.borderColor }}
            >
              <div className="flex items-start justify-between mb-2">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: law.borderColor, color: 'rgba(255,255,255,0.9)' }}
                >
                  {law.category}
                </span>
              </div>

              <h4 className="text-sm font-bold text-white mb-3">{law.title}</h4>

              <div className="formula-box mb-3 text-sm">
                {law.formula}
              </div>

              <div className="space-y-1 mb-3">
                {law.variables.map((v) => (
                  <div key={`${law.id}-var-${v}`} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                    <span className="text-primary mt-0.5 flex-shrink-0">◆</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground/80 leading-relaxed border-t border-white/5 pt-2">
                {law.notes}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}