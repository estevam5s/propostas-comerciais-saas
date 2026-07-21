'use client';

import { motion } from 'framer-motion';
import { Smartphone, Tablet, Laptop, Sparkles } from 'lucide-react';

export function Demo() {
  return (
    <section
      id="demo"
      className="relative bg-black py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,92,246,0.06), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            Demonstração
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            Uma experiência impecável em{' '}
            <span className="text-white/40">qualquer tela</span>
          </h2>
          <p className="mt-5 text-white/50 text-lg leading-relaxed">
            Propostas desenhadas para impressionar — do desktop ao celular do
            seu cliente. Tudo responsivo, tudo bonito, tudo seu.
          </p>
        </motion.div>

        <div className="mt-20 perspective-1000">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center preserve-3d">
            {/* Laptop */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotateY: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 preserve-3d"
              style={{ transform: 'translateZ(40px)' }}
            >
              <div className="relative rounded-xl overflow-hidden border border-white/15 card-shadow-dark bg-[#0a0a0a]">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <div className="mx-auto text-[10px] text-white/30">
                    propostas-comerciais-saas.vercel.app/p/acme-studios
                  </div>
                </div>
                <div className="p-8 min-h-[320px] bg-gradient-to-br from-white/[0.02] to-transparent">
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-8 w-8 rounded-md bg-gradient-to-br from-[#a78bfa] to-[#7c3aed]" />
                    <div className="text-[10px] text-white/40">
                      Proposta #1024
                    </div>
                  </div>
                  <div className="text-2xl font-display text-white mb-2">
                    Redesign de Marca
                  </div>
                  <div className="text-xs text-white/40 mb-6">
                    Acme Studios · v3 · 12 jan 2026
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="h-2 w-full bg-white/10 rounded-full" />
                    <div className="h-2 w-5/6 bg-white/10 rounded-full" />
                    <div className="h-2 w-4/6 bg-white/10 rounded-full" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="rounded-md border border-white/10 p-3"
                      >
                        <div className="h-1.5 w-10 bg-white/20 rounded-full mb-2" />
                        <div className="h-1.5 w-full bg-white/10 rounded-full" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="text-xs text-white/40">Total</div>
                    <div className="text-xl font-display text-[#a78bfa]">
                      R$ 24.800
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx-auto w-1/2 h-3 bg-white/10 rounded-b-xl" />
              <div className="mx-auto w-3/4 h-1.5 bg-white/5 rounded-b-xl" />
            </motion.div>

            {/* Tablet + Mobile stack */}
            <div
              className="lg:col-span-5 flex justify-center gap-6 preserve-3d"
              style={{ transform: 'translateZ(20px)' }}
            >
              {/* Tablet */}
              <motion.div
                initial={{ opacity: 0, y: 40, rotateY: -8 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="hidden sm:block"
              >
                <div className="rounded-[20px] border border-white/15 bg-[#0a0a0a] p-3 card-shadow-dark w-56">
                  <div className="rounded-xl overflow-hidden bg-white/[0.02]">
                    <div className="p-4">
                      <div className="h-6 w-6 rounded-md bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] mb-3" />
                      <div className="text-sm text-white font-medium mb-1">
                        Proposta
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full mb-1.5" />
                      <div className="h-1.5 w-4/5 bg-white/10 rounded-full mb-4" />
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="rounded border border-white/10 p-2">
                          <div className="h-1 w-8 bg-white/20 rounded-full mb-1.5" />
                          <div className="h-1 w-full bg-white/10 rounded-full" />
                        </div>
                        <div className="rounded border border-white/10 p-2">
                          <div className="h-1 w-8 bg-white/20 rounded-full mb-1.5" />
                          <div className="h-1 w-full bg-white/10 rounded-full" />
                        </div>
                      </div>
                      <div className="rounded bg-[#a78bfa] text-black text-[10px] font-medium py-2 text-center">
                        Assinar proposta
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Mobile */}
              <motion.div
                initial={{ opacity: 0, y: 40, rotateY: -4 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="rounded-[24px] border border-white/20 bg-[#0a0a0a] p-2 card-shadow-dark w-36">
                  <div className="rounded-2xl overflow-hidden bg-white/[0.02]">
                    <div className="h-4 bg-white/5 flex items-center justify-center">
                      <div className="h-1 w-8 bg-white/20 rounded-full" />
                    </div>
                    <div className="p-3">
                      <div className="h-5 w-5 rounded bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] mb-2" />
                      <div className="text-[10px] text-white font-medium mb-1">
                        Proposta
                      </div>
                      <div className="h-1 w-full bg-white/10 rounded-full mb-1" />
                      <div className="h-1 w-3/4 bg-white/10 rounded-full mb-3" />
                      <div className="space-y-1.5 mb-3">
                        <div className="rounded border border-white/10 p-1.5">
                          <div className="h-0.5 w-6 bg-white/20 rounded-full mb-1" />
                          <div className="h-0.5 w-full bg-white/10 rounded-full" />
                        </div>
                        <div className="rounded border border-white/10 p-1.5">
                          <div className="h-0.5 w-6 bg-white/20 rounded-full mb-1" />
                          <div className="h-0.5 w-full bg-white/10 rounded-full" />
                        </div>
                      </div>
                      <div className="rounded bg-[#a78bfa] text-black text-[8px] font-medium py-1.5 text-center">
                        Assinar
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Device labels */}
        <div className="mt-12 flex items-center justify-center gap-8 text-white/40 text-xs">
          <div className="flex items-center gap-2">
            <Laptop className="h-4 w-4" /> Desktop
          </div>
          <div className="flex items-center gap-2">
            <Tablet className="h-4 w-4" /> Tablet
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4" /> Mobile
          </div>
        </div>
      </div>
    </section>
  );
}
