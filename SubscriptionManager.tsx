'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SUBSCRIPTION_PLANS } from '@/config/subscription';

const ICONS: Record<string, any> = { FREE: Check, PLUS: Star, BUSINESS: Shield, PRO: Star, ENTERPRISE: Shield };

interface Props {
  current?: 'FREE' | 'PLUS' | 'BUSINESS' | 'PRO' | 'ENTERPRISE';
  onChange?: (tier: 'FREE' | 'PLUS' | 'BUSINESS' | 'PRO' | 'ENTERPRISE') => void;
}

export function SubscriptionManager({ current: controlled, onChange }: Props) {
  const [current, setCurrent] = useState<'FREE' | 'PLUS' | 'BUSINESS' | 'PRO' | 'ENTERPRISE'>(controlled ?? 'PLUS');
  const [loading, setLoading] = useState<string | null>(null);

  function changePlan(plan: typeof current) {
    setLoading(plan);
    setTimeout(() => {
      setCurrent(plan);
      onChange?.(plan);
      setLoading(null);
    }, 800);
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(SUBSCRIPTION_PLANS).map(([key, plan]) => {
        const Icon = ICONS[key] ?? Check;
        const isCurrent = current === key;
        return (
          <motion.div key={key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="pop-in rounded-xl border bg-card p-6 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">{plan.name}</h3>
              </div>
              <div className="text-sm text-muted-foreground">${plan.price}/mo</div>
            </div>
            <div className="mb-4 text-xs text-muted-foreground">{plan.tokens === -1 ? 'Unlimited tokens' : `${plan.tokens} tokens/month`}</div>
            <ul className="mb-4 space-y-1 text-sm text-muted-foreground">
              {plan.features.slice(0, 3).map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-primary" /> {f}</li>
              ))}
            </ul>
            <Button
              variant={isCurrent ? 'outline' : 'default'}
              disabled={!!loading}
              onClick={() => changePlan(key as any)}
              className="w-full"
            >
              {loading === key ? 'Updating...' : isCurrent ? 'Current plan' : 'Choose plan'}
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
}
