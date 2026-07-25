'use client';

import { motion } from 'framer-motion';
import {
  Sparkles,
  FileText,
  PenTool,
  Users,
  BarChart3,
  Share2,
  LayoutTemplate,
  CheckCircle2,
  History,
  Wallet,
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Geração por IA',
    description:
      'Descreva a oportunidade em linguagem natural e receba uma proposta completa, estruturada e pronta para enviar.',
    accent: true,
  },
  {
    icon: FileText,
    title: 'PDFs profissionais',
    description:
      'Exporte documentos com identidade visual, tipografia premium e layout editorial — sem Word, sem Canva.',
  },
  {
    icon: PenTool,
    title: 'Assinatura digital',
    description:
      'Cliente assina em segundos, com validade jurídica. Você é notificado no momento da assinatura.',
  },
  {
    icon: Users,
    title: 'CRM integrado',
    description:
      'Clientes, oportunidades e propostas conectados. Toda a esteira comercial em um único lugar.',
  },
  {
    icon: BarChart3,
    title: 'Analytics em tempo real',
    description:
      'Saiba quando o cliente abriu, quanto tempo leu e quais seções ele relê. Negocie com informação.',
  },
  {
    icon: Share2,
    title: 'Compartilhamento por link',
    description:
      'Envie uma URL elegante em vez de um anexo pesado. Atualizações automáticas, sempre na versão certa.',
  },
  {
    icon: LayoutTemplate,
    title: 'Templates setoriais',
    description:
      'Modelos prontos para agências, consultorias, SaaS, construção civil e mais. Personalize com sua marca.',
  },
  {
    icon: CheckCircle2,
    title: 'Fluxo de aprovação',
    description:
      'Interno ou com o cliente. Comentários, versões e aprovação colaborativa sem fricção.',
  },
  {
    icon: History,
    title: 'Histórico e versões',
    description:
      'Cada alteração é versionada. Volte, compare e mantenha o rastro completo de cada proposta.',
  },
  {
    icon: Wallet,
    title: 'Financeiro embutido',
    description:
      'Condicionantes de pagamento, recorrência e integração com cobrança. A proposta vira cobrança sozinha.',
  },
];

export function Features() {
  return (
    <section
      id="recursos"
      className="relative bg-[#0a0a0a] py-24 lg:py-32 overflow-hidden"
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
            Recursos
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            Tudo que sua operação comercial{' '}
            <span className="text-white/40">precisa</span>
          </h2>
          <p className="mt-5 text-white/50 text-lg leading-relaxed">
            Da primeira conversa à assinatura, a Propostas.ai cobre o ciclo completo
            de vendas com ferramentas pensadas para converter.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`group relative rounded-2xl border p-6 hover:-translate-y-1 transition-all duration-300 ${
                f.accent
                  ? 'border-[#a78bfa]/30 bg-gradient-to-b from-[#a78bfa]/[0.06] to-transparent'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20'
              }`}
            >
              <div
                className={`h-11 w-11 rounded-xl flex items-center justify-center mb-4 ${
                  f.accent
                    ? 'bg-[#a78bfa] text-black'
                    : 'bg-white/5 border border-white/10 text-white/80'
                }`}
              >
                <f.icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-white font-medium text-base">{f.title}</h3>
              <p className="mt-2 text-white/50 text-sm leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
