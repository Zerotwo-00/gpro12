import React from 'react';

export default function LandingFooter() {
  return (
    <footer className="border-t border-white/5 py-8 text-center text-sm text-muted-foreground">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <span className="font-bold text-white">GeoRoad Pro</span>
        <span className="hidden sm:inline text-white/20">·</span>
        <span>منصة هندسية مفتوحة للجميع</span>
        <span className="hidden sm:inline text-white/20">·</span>
        <span>جميع الحسابات لأغراض تعليمية ومرجعية</span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground/60">
        © 2026 GeoRoad Pro. تصميم احترافي لخدمة مهندسي الطرق والمساحة.
      </p>
    </footer>
  );
}