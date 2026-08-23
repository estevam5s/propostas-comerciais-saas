'use client';

import { useEffect, useRef } from 'react';

/** Barra de progresso roxa no topo + glow roxo ambiente que intensifica com o scroll. */
export function ScrollFX() {
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const p = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (glowRef.current) glowRef.current.style.opacity = String(0.3 + p * 0.5);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={barRef} aria-hidden className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left"
        style={{ transform: 'scaleX(0)', background: 'linear-gradient(90deg,#8b5cf6,#c084fc,#7c3aed)' }} />
      <div ref={glowRef} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] blur-[110px] transition-opacity duration-300"
        style={{ opacity: 0.3, background: 'radial-gradient(60% 100% at 50% 0%, rgba(139,92,246,0.5), transparent 70%)' }} />
    </>
  );
}
