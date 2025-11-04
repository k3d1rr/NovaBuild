'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const BYPASS_PATHS = new Set<string>([
  '/onboarding',
  '/auth/signin',
  '/auth/signup',
]);

export function OnboardingGate() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    if (BYPASS_PATHS.has(pathname)) return;

    try {
      const flag = typeof window !== 'undefined' ? localStorage.getItem('novabuild_onboarded') : '1';
      if (!flag) {
        router.push('/onboarding');
      }
    } catch {
      // ignore
    }
  }, [pathname, router]);

  return null;
}
