'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTA() {
  return (
    <section
      id="cta"
      className="relative bg-black py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(193,251,212,0.12), transparent 70%)',
        }}
      />
      <div className="absolute inset-0 noise-bg opacity-40" />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c1fbd4]/30 bg-[#c1fbd4]/10 px-3 py-1 text-xs text-[#c1fbd4] mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Comece hoje
          </div>

          <h2 className="font-display text-5xl lg:text-6xl text-white tracking-tight text-balance leading-[1.05]">
            Sua próxima proposta pode sair{' '}
            <span className="bg-gradient-to-r from-[#c1fbd4] via-white to-[#c1fbd4] bg-clip-text text-transparent">
              em minutos
            </span>
          </h2>

          <p className="mt-6 text-white/50 text-lg leading-relaxed max-w-xl mx-auto text-balance">
            Junte-se a mais de 1.280 empresas que já transformaram a forma de
            criar, enviar e fechar propostas comerciais.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              size="lg"
              className="group rounded-full bg-white text-black hover:bg-white/90 px-8 h-13 text-base shadow-glow-white"
              asChild
            >
              <a href="#" className="flex items-center gap-2">
                Criar primeira proposta grátis
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="rounded-full text-white hover:bg-white/10 px-8 h-13 text-base border border-white/15"
              asChild
            >
              <a href="#recursos">Ver recursos</a>
            </Button>
          </div>

          <p className="mt-6 text-xs text-white/40">
            Sem cartão de crédito · 14 dias grátis · Cancele quando quiser
          </p>
        </motion.div>
      </div>
    </section>
  );
}
