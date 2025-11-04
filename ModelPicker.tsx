'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { SUBSCRIPTION_PLANS, hasModelAccess } from '@/config/subscription';
import { Button } from '@/components/ui/button';

interface ModelPickerProps {
  tier: keyof typeof SUBSCRIPTION_PLANS;
  value?: string;
  onChange?: (model: string) => void;
}

export function ModelPicker({ tier, value, onChange }: ModelPickerProps) {
  const models = useMemo(() => SUBSCRIPTION_PLANS[tier].models, [tier]);
  const [open, setOpen] = useState(false);

  function select(model: string) {
    onChange?.(model);
    setOpen(false);
  }

  return (
    <div className="relative">
      <Button variant="outline" onClick={() => setOpen((o) => !o)} className="w-full justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm">{value || 'Select model'}</span>
        </div>
        <ChevronDown className="h-4 w-4 opacity-70" />
      </Button>

      {open && (
        <div className="absolute z-50 mt-2 w-full rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg">
          {models.map((m) => {
            const allowed = hasModelAccess(tier, m);
            const active = value === m;
            return (
              <button
                key={m}
                onClick={() => allowed && select(m)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  allowed ? 'hover:bg-accent hover:text-accent-foreground' : 'opacity-50 cursor-not-allowed'
                }`}
              >
                <span>{m}</span>
                {active && <CheckCircle2 className="h-4 w-4 text-primary" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
