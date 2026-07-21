'use client';

import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverLink } from '@/components/landing/HoverCard';
import { Search, FileText, CreditCard, Users, Settings, Shield, Zap, BarChart3 } from 'lucide-react';

const categories = [
  { icon: FileText, title: 'Primeiros passos', desc: 'Crie sua conta e envie sua primeira proposta.', href: '#' },
  { icon: Zap, title: 'Geração por IA', desc: 'Como usar a IA para gerar propostas.', href: '#' },
  { icon: CreditCard, title: 'Cobrança e planos', desc: 'Pagamentos, upgrades e reembolsos.', href: '#' },
  { icon: Users, title: 'Clientes e CRM', desc: 'Gerencie seus contatos e pipeline.', href: '#' },
  { icon: BarChart3, title: 'Analytics', desc: 'Métricas, visualizações e relatórios.', href: '#' },
  { icon: Settings, title: 'Configurações', desc: 'Conta, empresa e identidade visual.', href: '#' },
  { icon: Shield, title: 'Segurança', desc: '2FA, permissões e auditoria.', href: '#' },
  { icon: Search, title: 'Integrações', desc: 'Conecte com suas ferramentas.', href: '#' },
];

const faqs = [
  { q: 'Como criar minha primeira proposta?', a: 'Clique em "Nova proposta", descreva a oportunidade para a IA e revise o conteúdo gerado.' },
  { q: 'Como funciona a assinatura digital?', a: 'O cliente recebe um link, lê a proposta e assina digitalmente com validade jurídica.' },
  { q: 'Posso cancelar a qualquer momento?', a: 'Sim. Não há fidelidade. Cancele em Configurações → Faturamento.' },
  { q: 'Como convido membros do time?', a: 'Em Configurações → Equipe, envie convites por e-mail.' },
];

export default function CentralDeAjudaPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Central de ajuda"
        title="Como podemos"
        highlight="ajudar?"
        subtitle="Guias, tutoriais e respostas para as perguntas mais frequentes sobre a Propostas.ai."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 mb-16">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
            <input
              type="text"
              placeholder="Pesquisar na ajuda..."
              className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/5 border border-white/10 text-base text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 transition-colors"
            />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((c, i) => (
              <HoverLink key={c.title} href={c.href} title={c.title} description={c.desc} icon={c.icon} />
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl text-white mb-10">Perguntas frequentes</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors">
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
