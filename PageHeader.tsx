'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
  title: ReactNode;
  subtitle?: ReactNode;
  right?: ReactNode;
}

export function PageHeader({ title, subtitle, right }: Props) {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold"><span className="gradient-text shine-once">{title}</span></h1>
        {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
      </motion.div>
      {right && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          {right}
        </motion.div>
      )}
    </div>
  );
}
