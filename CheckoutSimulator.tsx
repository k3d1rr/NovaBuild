'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Zap } from 'lucide-react';

const BUNDLES = [
  { tokens: 50, price: 10 },
  { tokens: 150, price: 25 },
  { tokens: 500, price: 75 },
];

export function CheckoutSimulator() {
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  function checkout() {
    if (selected == null) return;
    setStatus('processing');
    setTimeout(() => setStatus('success'), 1200);
  }

  if (status === 'success') {
    const bundle = selected != null ? BUNDLES[selected] : null;
    return (
      <div className="rounded-xl border bg-card p-6 text-center shadow-sm">
        <div className="mb-3 flex justify-center"><CheckCircle2 className="h-10 w-10 text-green-500" /></div>
        <h3 className="mb-1 text-xl font-semibold">Payment successful</h3>
        <p className="text-sm text-muted-foreground">{bundle ? `${bundle.tokens} tokens have been added to your balance.` : 'Your tokens have been added.'}</p>
        <div className="mt-4">
          <Button onClick={() => { setSelected(null); setStatus('idle'); }}>Buy more tokens</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {BUNDLES.map((b, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`rounded-xl border p-5 text-left transition-all ${selected === i ? 'border-primary shadow' : 'hover:border-primary'}`}
          >
            <div className="mb-2 flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /> <span className="font-semibold">{b.tokens} tokens</span></div>
            <div className="text-muted-foreground">${b.price}</div>
          </button>
        ))}
      </div>
      <div className="flex justify-end">
        <Button disabled={selected == null || status === 'processing'} onClick={checkout}>
          {status === 'processing' ? 'Processing…' : 'Checkout'}
        </Button>
      </div>
    </div>
  );
}
