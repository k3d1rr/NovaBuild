'use client';

import { motion } from 'framer-motion';
import { Home, ShoppingBag, Plus, Compass, HelpCircle, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NovaBudAvatar } from '@/components/novabud/NovaBudAvatar';

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: ShoppingBag, label: 'Shop', href: '/shop' },
  { icon: Plus, label: 'Create', href: '/create' },
];

const rightNavItems = [
  { icon: Compass, label: 'Explore', href: '/explore' },
  { icon: HelpCircle, label: 'Support', href: '/support' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export function Taskbar() {
  const pathname = usePathname();

  return (
    <>
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="fixed inset-x-0 bottom-6 z-50 flex justify-center"
      >
        <div className="frosted-glass morph-in flex w-fit items-center gap-2 rounded-full px-6 py-3 shadow-2xl">
          {/* Left Navigation */}
          {navItems.map((item) => (
            <TaskbarItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              href={item.href}
              active={pathname === item.href}
            />
          ))}

          {/* Center Chat Button with NovaBud */}
          <Link href="/chat">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative mx-2 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-neon-purple to-neon-blue p-[2px] shadow-lg transition-all hover:shadow-neon-purple/50"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
                <NovaBudAvatar size="sm" animated />
              </div>
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue opacity-0"
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
          </Link>

          {/* Right Navigation */}
          {rightNavItems.map((item) => (
            <TaskbarItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              href={item.href}
              active={pathname === item.href}
            />
          ))}
        </div>
      </motion.nav>

      {/* Chat dialog removed; navigate to /chat instead */}
    </>
  );
}

interface TaskbarItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  active: boolean;
}

function TaskbarItem({ icon: Icon, label, href, active }: TaskbarItemProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'group relative flex h-12 w-12 items-center justify-center rounded-full transition-all',
          active && 'bg-primary/10'
        )}
      >
        <Icon
          className={cn(
            'h-5 w-5 transition-colors',
            active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
          )}
        />
        
        {/* Tooltip */}
        <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-popover px-3 py-1.5 text-sm text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          {label}
        </div>

        {/* Active Indicator */}
        {active && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 rounded-full bg-primary/20"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
      </motion.div>
    </Link>
  );
}
