'use client';

import { motion } from 'framer-motion';
import { PropsWithChildren } from 'react';

export function RevealOnScroll({ children, delay = 0 }: PropsWithChildren<{ delay?: number }>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true, margin: '0px 0px -100px 0px' }}
    >
      {children}
    </motion.div>
  );
}
