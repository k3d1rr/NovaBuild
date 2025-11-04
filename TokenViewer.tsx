'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function TokenViewer() {
  const [balance, setBalance] = useState<number>(120);
  const [monthly, setMonthly] = useState<number>(200);
  const [loading, setLoading] = useState(false);

  const pct = Math.max(0, Math.min(100, Math.round((balance / monthly) * 100)));

  function refresh() {
    setLoading(true);
    setTimeout(() => {
      // Simulate token change from server
      const newBalance = Math.max(0, Math.min(monthly, balance - Math.floor(Math.random() * 10)));
      setBalance(newBalance);
      setLoading(false);
    }, 700);
  }

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Token balance</h3>
        </div>
        <Button size="sm" variant="outline" onClick={refresh} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>

      <div className="mb-2 flex items-baseline gap-2">
        <div className="text-2xl font-bold">{balance}</div>
        <div className="text-sm text-muted-foreground">/ {monthly} tokens</div>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-purple to-neon-blue"
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-2 text-xs text-muted-foreground">{pct}% of monthly allocation used</div>
    </div>
  );
}
