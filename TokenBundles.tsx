'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export function TokenBundles() {
  const bundles = [
    { tokens: 50, price: 10, popular: false },
    { tokens: 150, price: 25, popular: true },
    { tokens: 500, price: 75, popular: false },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {bundles.map((bundle, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className={`relative rounded-xl border p-6 ${
            bundle.popular ? 'border-primary shadow-lg' : 'border-border'
          }`}
        >
          {bundle.popular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              Popular
            </div>
          )}
          <div className="mb-4 flex items-center justify-center">
            <Zap className="h-12 w-12 text-primary" />
          </div>
          <div className="text-center">
            <p className="mb-2 text-3xl font-bold">{bundle.tokens}</p>
            <p className="mb-4 text-sm text-muted-foreground">tokens</p>
            <p className="text-2xl font-bold">${bundle.price}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
