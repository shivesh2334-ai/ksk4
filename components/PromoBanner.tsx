'use client';
import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-navy-950">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3 text-sm font-medium">
        <Sparkles size={14} />
        <span>
          <strong>Free Project Feasibility Assessment</strong> — Limited slots this month.{' '}
          <a href="#schedule" className="underline underline-offset-2 hover:no-underline font-semibold" onClick={() => setVisible(false)}>
            Book yours now →
          </a>
        </span>
        <button
          onClick={() => setVisible(false)}
          className="ml-auto opacity-60 hover:opacity-100 transition-opacity"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
