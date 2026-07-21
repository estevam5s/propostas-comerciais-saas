'use client';

import { motion } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';

const pillars = [
  {
    title: 'Descreva em linguagem natural',
    description:
      'Conte à IA o que você está oferecendo. Ela estrutura, escreve e formata a proposta inteira.',
  },
  {
    title: 'Cliente recebe um link elegante',
    description:
      'Nada de PDF em anexo. Uma página responsiva, com sua marca, assinatura digital e acompanhamento.',
  },
  {
    title: 'Você acompanha tudo em tempo real',
    description:
      'Visualizações, tempo de leitura, seções mais lidas, assinatura. Tudo no seu dashboard.',
  },
  {
    title: 'A IA aprende com cada vitória',
    description:
      'Cada proposta aprovada deixa a próxima melhor. A IA calibra tom, preço e estrutura sozinha.',
  },
];

export function Solution() {
  return (
    <section className="relative bg-[#0a0a0a] py-24 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.08), transparent 70%)',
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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/20 bg-[#a78bfa]/5 px-3 py-1 text-xs text-[#a78bfa] mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            A solução
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            Uma plataforma que faz a proposta{' '}
            <span className="bg-gradient-to-r from-[#a78bfa] to-white bg-clip-text text-transparent">
              por você
            </span>
          </h2>
          <p className="mt-5 text-white/50 text-lg leading-relaxed">
            A Propostas.ai substitui o trabalho manual por um fluxo inteligente que
            escreve, envia, acompanha e fecha — enquanto você foca no cliente.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-7"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-8 rounded-full bg-[#a78bfa]/10 border border-[#a78bfa]/30 flex items-center justify-center">
                  <Check className="h-4 w-4 text-[#a78bfa]" strokeWidth={2.5} />
                </div>
                <span className="text-xs text-white/40 font-mono">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-white font-medium text-xl">{p.title}</h3>
              <p className="mt-3 text-white/50 text-sm leading-relaxed">
                {p.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
