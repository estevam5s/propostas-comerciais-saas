'use client';

import { motion } from 'framer-motion';
import { Clock, FileX, TrendingDown, Repeat, AlertCircle } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: 'Horas perdidas em cada proposta',
    description:
      'Equipes comerciais gastam de 2 a 6 horas por proposta copiando, colando e formatando documentos.',
  },
  {
    icon: FileX,
    title: 'Propostas esquecidas em pastas',
    description:
      'Sem acompanhamento, propostas viram arquivos mortos. Você nunca sabe se o cliente abriu ou ignorou.',
  },
  {
    icon: TrendingDown,
    title: 'Conversão baixa sem analytics',
    description:
      'Sem dados sobre visualizações, tempo de leitura e engajamento, você negocia no escuro.',
  },
  {
    icon: Repeat,
    title: 'Processo manual e repetitivo',
    description:
      'Cada nova proposta recomeça do zero. Templates desatualizados, erros de cálculo, versões conflitantes.',
  },
];

export function Problem() {
  return (
    <section className="relative bg-black py-24 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(239,68,68,0.05), transparent 70%)',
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
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/5 px-3 py-1 text-xs text-red-300 mb-5">
            <AlertCircle className="h-3.5 w-3.5" />
            O problema
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            Criar propostas comerciais não deveria ser{' '}
            <span className="text-white/40">um pesadelo</span>
          </h2>
          <p className="mt-5 text-white/50 text-lg leading-relaxed">
            O jeito tradicional de fazer propostas drena tempo, perde vendas e
            cansa sua equipe. E o pior: você nem sabe onde está perdendo.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <p.icon className="h-5 w-5 text-red-300" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-white font-medium text-lg">{p.title}</h3>
                  <p className="mt-2 text-white/50 text-sm leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
