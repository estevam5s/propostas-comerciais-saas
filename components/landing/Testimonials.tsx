'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Reduzimos o tempo de criação de propostas de 4 horas para 12 minutos. A qualidade melhorou e nossa taxa de fechamento subiu 34%.',
    name: 'Marina Costa',
    role: 'Head de Vendas · Nimbus',
    initials: 'MC',
  },
  {
    quote:
      'A IA da Propostas.ai entende o contexto da venda melhor que muito estagiário. As propostas saem prontas, elegantes e com a nossa cara.',
    name: 'Rafael Andrade',
    role: 'CEO · Vertex Digital',
    initials: 'RA',
  },
  {
    quote:
      'O acompanhamento em tempo real mudou nosso jogo. Sei exatamente quando o cliente está lendo e volto na hora certa.',
    name: 'Júlia Mendes',
    role: 'Diretora Comercial · Quartz',
    initials: 'JM',
  },
  {
    quote:
      'Assinatura digital + link elegante = clientes impressionados. Parecemos uma empresa três vezes maior do que somos.',
    name: 'Pedro Vasconcelos',
    role: 'Fundador · Helio Studio',
    initials: 'PV',
  },
  {
    quote:
      'Migrei 100% da operação de propostas para a Propostas.ai. O CRM integrado acabou com a bagunça das planilhas.',
    name: 'Camila Rocha',
    role: 'Head de Ops · Lumen',
    initials: 'CR',
  },
  {
    quote:
      'Os templates setoriais são um achado. Para consultoria, SaaS e agência, cada um com a estrutura certa.',
    name: 'Bruno Tavares',
    role: 'Sócio · Orbit Consulting',
    initials: 'BT',
  },
];

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="relative bg-black py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,92,246,0.05), transparent 70%)',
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
            Depoimentos
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            Times que pararam de perder tempo{' '}
            <span className="text-white/40">com propostas</span>
          </h2>
          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#a78bfa] text-[#a78bfa]"
                />
              ))}
            </div>
            <span className="text-sm text-white/50">
              4.9 / 5 · mais de 1.280 avaliações
            </span>
          </div>
        </motion.div>

        <div className="mt-16 columns-1 md:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="mb-5 break-inside-avoid rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-colors"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-3.5 w-3.5 fill-[#a78bfa] text-[#a78bfa]"
                  />
                ))}
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                "{t.quote}"
              </p>
              <div className="mt-5 pt-5 border-t border-white/10 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center text-black text-xs font-semibold">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm text-white font-medium">
                    {t.name}
                  </div>
                  <div className="text-xs text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
