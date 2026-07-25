'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { GlowButton } from '@/components/landing/HoverCard';
import { Check, ArrowRight, Sparkles, Zap, Building2 } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    icon: Sparkles,
    price: 'R$ 0',
    period: '/mês',
    desc: 'Para começar a criar propostas com IA.',
    features: ['3 propostas por mês', 'Geração por IA (básico)', '1 template', 'Compartilhamento por link', 'Visualizações básicas'],
    cta: 'Começar grátis',
    highlight: false,
  },
  {
    name: 'Pro',
    icon: Zap,
    price: 'R$ 149',
    period: '/mês',
    desc: 'Para times que vendem todos os dias.',
    features: ['100 propostas por mês', 'IA ilimitada', 'Todos os templates', 'Assinatura digital', 'Analytics avançado', 'CRM integrado', 'Automações'],
    cta: 'Assinar Pro',
    highlight: true,
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: 'Sob consulta',
    period: '',
    desc: 'Para grandes operações comerciais.',
    features: ['Propostas ilimitadas', 'IA com fine-tuning', 'Templates customizados', 'SSO e SAML', 'API completa', 'Gestor de conta', 'SLA 99.9%'],
    cta: 'Falar com vendas',
    highlight: false,
  },
];

const faqs = [
  { q: 'Posso trocar de plano a qualquer momento?', a: 'Sim. Você pode fazer upgrade ou downgrade quando quiser. A cobrança é ajustada proporcionalmente.' },
  { q: 'O plano gratuito expira?', a: 'Não. O plano Free é gratuito para sempre, com limite de 3 propostas por mês.' },
  { q: 'Como funciona a assinatura digital?', a: 'A assinatura via Propostas.ai atende aos requisitos da MP 2.200-2 e da Lei 14.063/2020, com trilha de auditoria completa.' },
  { q: 'Vocês oferecem desconto anual?', a: 'Sim. Planos anuais têm 20% de desconto em relação ao mensal. Fale com nosso time comercial.' },
];

export default function PrecosPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <MarketingShell>
      <PageHero
        badge="Preços"
        title="Preços simples para"
        highlight="times que crescem"
        subtitle="Comece grátis. Faça upgrade quando precisar. Cancele quando quiser. Sem pegadinhas, sem fidelidade."
      />

      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className={`text-sm ${!annual ? 'text-white' : 'text-white/40'}`}>Mensal</span>
        <button
          onClick={() => setAnnual((v) => !v)}
          className="relative h-7 w-12 rounded-full bg-white/10 border border-white/15 transition-colors"
        >
          <motion.span
            animate={{ x: annual ? 22 : 2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute top-1 h-5 w-5 rounded-full bg-[#c1fbd4]"
          />
        </button>
        <span className={`text-sm ${annual ? 'text-white' : 'text-white/40'}`}>
          Anual <span className="text-[#c1fbd4] text-xs">-20%</span>
        </span>
      </div>

      {/* Plans */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-2xl p-7 transition-all duration-300 ${
                  plan.highlight
                    ? 'border-2 border-[#c1fbd4]/40 bg-gradient-to-b from-[#c1fbd4]/[0.08] to-transparent shadow-glow-green'
                    : 'border border-white/10 bg-white/[0.02] hover:border-white/20'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#c1fbd4] text-black text-[10px] font-semibold uppercase tracking-wider">
                    Mais popular
                  </div>
                )}
                <div className="flex items-center gap-2.5 mb-5">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${plan.highlight ? 'bg-[#c1fbd4] text-black' : 'bg-white/5 border border-white/10 text-white/60'}`}>
                    <plan.icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <span className="text-white font-medium">{plan.name}</span>
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-display text-white tracking-tight">
                    {plan.name === 'Enterprise' ? plan.price : annual ? `R$ ${Math.round(Number(plan.price.replace(/\D/g, '')) * 0.8)}` : plan.price}
                  </span>
                  {plan.period && <span className="text-white/40 text-sm">{plan.period}</span>}
                </div>
                <p className="text-sm text-white/50 mb-6">{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check className="h-4 w-4 text-[#c1fbd4] shrink-0 mt-0.5" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <GlowButton href={plan.name === 'Enterprise' ? '/contato' : '/login'} variant={plan.highlight ? 'primary' : 'secondary'}>
                  {plan.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </GlowButton>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-24">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl text-white mb-10">Perguntas sobre preços</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="text-white font-medium text-sm mb-2">{faq.q}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
