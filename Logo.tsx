'use client';

import { motion } from 'framer-motion';

export function Logo({ size = 24 }: { size?: number }) {
  return (
    <motion.div
      className="flex items-center gap-2"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="relative grid h-6 w-6 place-items-center rounded-lg"
        style={{ width: size, height: size }}
      >
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue blur-[2px]" />
        <div className="relative z-10 h-full w-full rounded-lg bg-background" />
      </div>
      <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-sm font-semibold text-transparent">
        NovaBuild
      </span>
    </motion.div>
  );
}
