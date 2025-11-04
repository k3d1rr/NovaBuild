'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NovaBudAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

export function NovaBudAvatar({ size = 'md', animated = false, className }: NovaBudAvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  };

  return (
    <motion.div
      className={cn(
        'relative flex items-center justify-center rounded-full bg-gradient-to-br from-neon-purple via-neon-blue to-neon-pink',
        sizeClasses[size],
        className
      )}
      animate={
        animated
          ? {
              boxShadow: [
                '0 0 20px rgba(168, 85, 247, 0.4)',
                '0 0 40px rgba(168, 85, 247, 0.8)',
                '0 0 20px rgba(168, 85, 247, 0.4)',
              ],
            }
          : {}
      }
      transition={animated ? { duration: 2, repeat: Infinity } : {}}
    >
      <Sparkles className={cn('text-white', iconSizes[size])} />
    </motion.div>
  );
}
