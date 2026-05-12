import React from 'react';
import LawsGrid from '../LawsGrid';

export default function LawsSection() {
  return (
    <div>
      <div className="mb-5">
        <h2 className="text-2xl font-black text-white mb-1">القوانين الهندسية</h2>
        <p className="text-muted-foreground text-sm">مرجع شامل للقوانين المستخدمة في هندسة الطرق والمساحة</p>
      </div>
      <LawsGrid />
    </div>
  );
}