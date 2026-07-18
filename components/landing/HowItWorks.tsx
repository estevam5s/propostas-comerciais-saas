'use client';

import { motion } from 'framer-motion';
import { PenLine, Sparkles, Send, Signature } from 'lucide-react';

const steps = [
  {
    icon: PenLine,
    title: 'Descreva a oportunidade',
    description:
      'Conte à IA o cliente, o serviço e o contexto. Em segundos ela entende o que precisa entregar.',
  },
  {
    icon: Sparkles,
    title: 'A IA gera a proposta',
    description:
      'Estrutura, copy, escopo, preço e condições — tudo escrito e formatado com a sua identidade.',
  },
  {
    icon: Send,
    title: 'Envie um link elegante',
    description:
      'Compartilhe uma URL responsiva, com assinatura digital e acompanhamento embutido.',
  },
  {
    icon: Signature,
    title: 'Acompanhe e feche',
    description:
      'Veja em tempo real quando o cliente abre, lê e assina. Receba notificação no momento da assinatura.',
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative bg-black py-24 lg:py-32 overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 mb-5">
            Como funciona
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            Da conversa à assinatura em{' '}
            <span className="bg-gradient-to-r from-[#c1fbd4] to-white bg-clip-text text-transparent">
              quatro passos
            </span>
          </h2>
        </motion.div>

        <div className="mt-20 relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`md:grid md:grid-cols-2 md:gap-12 items-center ${
                  i % 2 === 0 ? '' : 'md:[direction:rtl]'
                }`}
              >
                <div
                  className={`relative pl-12 md:pl-0 md:[direction:ltr] ${
                    i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3 md:inline-flex md:flex-row-reverse md:items-center">
                    <span
                      className={`text-xs font-mono text-white/40 ${
                        i % 2 === 0 ? 'md:order-2' : ''
                      }`}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-white font-display text-2xl mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed max-w-md md:inline-block">
                    {step.description}
                  </p>
                </div>

                <div className="relative hidden md:flex justify-center md:[direction:ltr]">
                  <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#c1fbd4] shadow-glow-green ring-4 ring-black" />
                  <motion.div
                    whileHover={{ scale: 1.05, rotateY: 8 }}
                    className="h-24 w-24 rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.06] to-transparent flex items-center justify-center preserve-3d"
                  >
                    <step.icon
                      className="h-9 w-9 text-[#c1fbd4]"
                      strokeWidth={1.5}
                    />
                  </motion.div>
                </div>

                {/* Mobile icon */}
                <div className="md:hidden absolute left-0 top-0 h-12 w-12 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center">
                  <step.icon className="h-5 w-5 text-[#c1fbd4]" strokeWidth={1.5} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
