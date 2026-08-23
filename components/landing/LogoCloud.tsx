'use client';

import { motion } from 'framer-motion';

const logos = [
  'Nimbus',
  'Vertex',
  'Quartz',
  'Helio',
  'Atlas',
  'Lumen',
  'Orbit',
  'Cobalt',
];

export function LogoCloud() {
  return (
    <section className="relative bg-black py-16 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs uppercase tracking-[0.2em] text-white/40 mb-10"
        >
          Empresas que confiam na Propostas.ai
        </motion.p>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="flex gap-16 animate-scroll-left">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="shrink-0 flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
              >
                <div className="h-6 w-6 rounded-md border border-white/20" />
                <span className="font-display text-xl tracking-tight">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
