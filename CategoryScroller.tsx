'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import {
  Globe,
  FileText,
  Layout,
  BookOpen,
  ShoppingBag,
  ChartBar,
  Newspaper,
  UserCircle2,
  Building2,
  Wrench,
  Maximize,
  Upload,
  MoreHorizontal,
} from 'lucide-react';

export type CategoryKey =
  | 'landing'
  | 'blog'
  | 'portfolio'
  | 'docs'
  | 'ecommerce'
  | 'dashboard'
  | 'news'
  | 'personal'
  | 'saas'
  | 'agency'
  | 'custom'
  | 'upload'
  | 'more';

const categories: Array<{
  key: CategoryKey;
  label: string;
  icon: any;
  color: string; // legacy color class (not primary bg now)
  tint?: string; // hex used to softly tint the chip bg
  template?: string; // template param for /create
}> = [
  { key: 'landing', label: 'Landing page', icon: Globe, color: 'bg-[#4C5DFF]/80', tint: '#4C5DFF', template: 'landing' },
  { key: 'blog', label: 'Blog', icon: Newspaper, color: 'bg-[#B24EFF]/80', tint: '#B24EFF', template: 'blog' },
  { key: 'portfolio', label: 'Portfolio', icon: Layout, color: 'bg-[#FF3B7F]/80', tint: '#FF3B7F', template: 'portfolio' },
  { key: 'docs', label: 'Documentation', icon: BookOpen, color: 'bg-[#00C2FF]/80', tint: '#00C2FF', template: 'docs' },
  { key: 'ecommerce', label: 'E‑commerce', icon: ShoppingBag, color: 'bg-[#0F6BFF]/80', tint: '#0F6BFF', template: 'ecommerce' },
  { key: 'dashboard', label: 'Dashboard', icon: ChartBar, color: 'bg-[#1FC6B7]/80', tint: '#1FC6B7', template: 'dashboard' },
  { key: 'news', label: 'News/Magazine', icon: FileText, color: 'bg-[#7C4DFF]/80', tint: '#7C4DFF', template: 'news' },
  { key: 'personal', label: 'Personal site', icon: UserCircle2, color: 'bg-[#8B5CF6]/80', tint: '#8B5CF6', template: 'personal' },
  { key: 'saas', label: 'SaaS app', icon: Wrench, color: 'bg-[#FF6A00]/80', tint: '#FF6A00', template: 'saas' },
  { key: 'agency', label: 'Agency/Studio', icon: Building2, color: 'bg-[#3FB1B5]/80', tint: '#3FB1B5', template: 'agency' },
  { key: 'custom', label: 'Blank project', icon: Maximize, color: 'bg-muted/70', tint: '#888888', template: 'blank' },
  { key: 'upload', label: 'Import project', icon: Upload, color: 'bg-muted/70', tint: '#888888', template: 'blank' },
  { key: 'more', label: 'More', icon: MoreHorizontal, color: 'bg-muted' },
];

export function CategoryScroller() {
  const items = useMemo(() => categories, []);
  return (
    <div className="mt-5 w-full overflow-x-auto">
      <motion.div
        className="flex min-w-max items-stretch gap-3"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
      >
        {items.map((c) => {
          const Icon = c.icon;
          const href = c.template ? `/create?template=${c.template}` : '/create';
          return (
            <motion.div key={c.key} variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}>
              <Link href={href} className="group" title={c.label}>
                <div className="flex w-24 flex-col items-center">
                  <div
                    className={cn(
                      'relative grid h-12 w-12 place-items-center rounded-full bg-card/70 text-white ring-1 ring-border backdrop-blur supports-[backdrop-filter]:bg-card/60 shadow-sm transition-transform group-hover:scale-105'
                    )}
                    style={{ backgroundImage: `linear-gradient(180deg, ${c.tint ?? '#777'}22, transparent)` }}
                  >
                    <Icon className="h-5 w-5 text-foreground/70 group-hover:text-foreground" />
                    {c.key === 'landing' && (
                      <span className="absolute -right-1 -top-1 rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                        New
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-center text-xs text-muted-foreground group-hover:text-foreground">
                    {c.label}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
