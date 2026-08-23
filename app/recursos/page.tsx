import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard } from '@/components/landing/HoverCard';
import {
  Sparkles, FileText, PenTool, Users, BarChart3, Share2,
  LayoutTemplate, CheckCircle2, History, Wallet, Zap, Shield,
} from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'Geração por IA', desc: 'Descreva a oportunidade em linguagem natural e receba uma proposta completa.' },
  { icon: FileText, title: 'PDFs profissionais', desc: 'Exporte documentos com identidade visual e layout editorial — sem Word.' },
  { icon: PenTool, title: 'Assinatura digital', desc: 'Cliente assina em segundos, com validade jurídica e trilha de auditoria.' },
  { icon: Users, title: 'CRM integrado', desc: 'Clientes, oportunidades e propostas conectados em um único lugar.' },
  { icon: BarChart3, title: 'Analytics em tempo real', desc: 'Saiba quando o cliente abriu, quanto tempo leu e quais seções releu.' },
  { icon: Share2, title: 'Compartilhamento por link', desc: 'URL elegante em vez de anexo. Atualizações automáticas.' },
  { icon: LayoutTemplate, title: 'Templates setoriais', desc: 'Modelos prontos para agências, consultorias, SaaS e mais.' },
  { icon: CheckCircle2, title: 'Fluxo de aprovação', desc: 'Comentários, versões e aprovação colaborativa sem fricção.' },
  { icon: History, title: 'Histórico e versões', desc: 'Cada alteração é versionada. Rastro completo de cada proposta.' },
  { icon: Wallet, title: 'Financeiro embutido', desc: 'Condicionantes de pagamento e integração com cobrança.' },
  { icon: Zap, title: 'Automações', desc: 'Lembretes automáticos, follow-ups e gatilhos por comportamento.' },
  { icon: Shield, title: 'Segurança enterprise', desc: 'Criptografia ponta a ponta, SSO, auditoria e isolamento por conta.' },
];

export const metadata = { title: 'Recursos' };

export default function RecursosPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Recursos"
        title="Tudo que sua operação comercial"
        highlight="precisa"
        subtitle="Da primeira conversa à assinatura, a Propostas.ai cobre o ciclo completo de vendas com ferramentas pensadas para converter."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <HoverCard key={f.title} delay={(i % 3) * 0.05}>
                <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
                  <f.icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                </div>
                <h3 className="text-white font-medium">{f.title}</h3>
                <p className="mt-2 text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
