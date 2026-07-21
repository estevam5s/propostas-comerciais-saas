'use client';

import { motion } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';

const before = [
  '2 a 6 horas por proposta',
  'PDF em anexo que ninguém abre',
  'Sem saber se o cliente visualizou',
  'Templates desatualizados no Word',
  'Assinatura por print e e-mail',
  'Planilhas desconexas de clientes',
  'Conversão desconhecida',
  'Erros de cálculo e versão',
];

const after = [
  'Proposta pronta em minutos',
  'Link elegante e responsivo',
  'Analytics de visualização em tempo real',
  'Templates setoriais sempre atualizados',
  'Assinatura digital com validade jurídica',
  'CRM integrado a cada proposta',
  'Taxa de conversão por template e setor',
  'Versões automáticas e auditáveis',
];

export function Benefits() {
  return (
    <section className="relative bg-[#0a0a0a] py-24 lg:py-32 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 mb-5">
            Antes & depois
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            O mesmo trabalho,{' '}
            <span className="text-white/40">outra dimensão</span>
          </h2>
          <p className="mt-5 text-white/50 text-lg leading-relaxed">
            Veja o que muda quando você troca o processo manual pela Propostas.ai.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          {/* Arrow connector */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-[#a78bfa] items-center justify-center shadow-glow-green">
            <ArrowRight className="h-5 w-5 text-black" strokeWidth={2.5} />
          </div>

          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-7"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-white/40 mb-5">
              Antes
            </div>
            <ul className="space-y-4">
              {before.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/50">
                  <div className="h-5 w-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="h-3 w-3 text-white/40" strokeWidth={2.5} />
                  </div>
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-[#a78bfa]/30 bg-gradient-to-b from-[#a78bfa]/[0.06] to-transparent p-7"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-[#a78bfa] mb-5">
              Depois
            </div>
            <ul className="space-y-4">
              {after.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white">
                  <div className="h-5 w-5 rounded-full bg-[#a78bfa] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-black" strokeWidth={3} />
                  </div>
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
