import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard } from '@/components/landing/HoverCard';
import { Sparkles, Zap, Shield, FileText, BarChart3 } from 'lucide-react';

const updates = [
  { date: '18 jul 2026', tag: 'Novidade', icon: Sparkles, title: 'Geração por IA com templates setoriais', desc: 'Agora a IA gera propostas estruturadas por setor, com tom e escopo calibrados para cada tipo de negócio.' },
  { date: '10 jul 2026', tag: 'Recurso', icon: Zap, title: 'Automações de follow-up', desc: 'Configure lembretes automáticos quando um cliente não abre a proposta em X dias.' },
  { date: '02 jul 2026', tag: 'Segurança', icon: Shield, title: 'SSO via SAML 2.0', desc: 'Disponível no plano Enterprise. Integração com Okta, Azure AD e Google Workspace.' },
  { date: '24 jun 2026', tag: 'Recurso', icon: FileText, title: 'Editor de seções com drag-and-drop', desc: 'Reorganize seções da proposta arrastando, com preview em tempo real.' },
  { date: '15 jun 2026', tag: 'Melhoria', icon: BarChart3, title: 'Analytics de seções mais lidas', desc: 'Veja não apenas se o cliente abriu, mas quais seções ele releu e quanto tempo passa em cada uma.' },
];

export const metadata = { title: 'Novidades' };

export default function NovidadesPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Novidades"
        title="O que estamos"
        highlight="construindo"
        subtitle="Atualizações, novos recursos e melhorias — tudo que muda na Propostas.ai, em um só lugar."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 space-y-4">
          {updates.map((u, i) => (
            <HoverCard key={u.title} delay={i * 0.05}>
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-[#c1fbd4]/10 border border-[#c1fbd4]/20 flex items-center justify-center shrink-0">
                  <u.icon className="h-5 w-5 text-[#c1fbd4]" strokeWidth={1.75} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider">{u.date}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#c1fbd4]/10 border border-[#c1fbd4]/20 text-[#c1fbd4]">{u.tag}</span>
                  </div>
                  <h3 className="text-white font-medium mb-1.5">{u.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{u.desc}</p>
                </div>
              </div>
            </HoverCard>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
