'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

export function useScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = Array.from(
      container.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    if (!elements.length) return;

    elements.forEach((el) => {
      el.style.opacity = '0';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.delay ?? 0);
          const translateY = Number(el.dataset.translate ?? 24);
          animate(el, {
            translateY: [translateY, 0],
            opacity: [0, 1],
            duration: 800,
            delay,
            ease: 'outExpo',
          });
          observer.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return containerRef;
}

export { animate, stagger };
