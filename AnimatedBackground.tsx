'use client';

import { useEffect, useRef } from 'react';

export function AnimatedBackground() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let req = 0;
    let t = 0;
    const loop = () => {
      t += 0.0025;
      const x = 50 + Math.sin(t) * 50;
      el.style.backgroundPosition = `${x}% 0, ${100 - x}% 100`;
      req = requestAnimationFrame(loop);
    };
    req = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(req);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-[0.25]"
      style={{
        backgroundImage:
          'radial-gradient(600px 200px at 0% 0%, rgba(179, 67, 255, 0.15), transparent), radial-gradient(600px 200px at 100% 100%, rgba(0, 170, 255, 0.15), transparent)'
      }}
    />
  );
}
