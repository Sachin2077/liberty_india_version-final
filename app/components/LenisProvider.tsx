'use client';

import { ReactLenis } from 'lenis/react';
import { useEffect, useState } from 'react';

/**
 * Site-wide momentum scroll. Mounts a single root Lenis instance so any
 * descendant can call `useLenis()` (e.g. Parallax). Disables itself when
 * the user prefers reduced motion — Lenis falls through to native scroll.
 */
export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (reducedMotion) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        // 0.12 reads crisper than the 0.1 default — fewer intermediate frames
        // for the compositor to chew through, motion still glides.
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }}
    >
      {children}
    </ReactLenis>
  );
}
