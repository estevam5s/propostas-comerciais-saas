import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard } from '@/components/landing/HoverCard';
import {
  CreditCard, Mail, Calendar, MessageSquare, Zap, FileText,
  Plug, Webhook, Link2, Cloud, Database, Settings,
} from 'lucide-react';

const integrations = [
  { icon: CreditCard, nome: 'Stripe', desc: 'Cobrança automática ao assinar a proposta.', categoria: 'Pagamentos' },
  { icon: Mail, nome: 'Gmail / Outlook', desc: 'Envie propostas direto do seu e-mail.', categoria: 'E-mail' },
  { icon: Calendar, nome: 'Google Calendar', desc: 'Agende follow-ups automaticamente.', categoria: 'Produtividade' },
  { icon: MessageSquare, nome: 'Slack', desc: 'Notificações de visualização e assinatura.', categoria: 'Comunicação' },
  { icon: Zap, nome: 'Zapier', desc: 'Conecte com 5.000+ apps sem código.', categoria: 'Automação' },
  { icon: FileText, nome: 'Notion', desc: 'Sincronize propostas com seu workspace.', categoria: 'Produtividade' },
  { icon: Link2, nome: 'HubSpot', desc: 'Sincronize contatos e deals bidirecionalmente.', categoria: 'CRM' },
  { icon: Plug, nome: 'Pipedrive', desc: 'Crie propostas a partir de oportunidades.', categoria: 'CRM' },
  { icon: Cloud, nome: 'Google Drive', desc: 'Backup automático de propostas em PDF.', categoria: 'Armazenamento' },
  { icon: MessageSquare, nome: 'WhatsApp', desc: 'Envie propostas e receba respostas via WhatsApp.', categoria: 'Comunicação' },
  { icon: Webhook, nome: 'Webhooks', desc: 'Eventos em tempo real para qualquer endpoint.', categoria: 'Developer' },
  { icon: Database, nome: 'API REST', desc: 'Integração completa com nossa API documentada.', categoria: 'Developer' },
];

export const metadata = { title: 'Integrações' };

export default function IntegracoesPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Integrações"
        title="Conecte a Propostas.ai com"
        highlight="tudo que você usa"
        subtitle="Mais de 12 integrações nativas e uma API completa para conectar a Propostas.ai ao seu stack."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((int, i) => (
              <HoverCard key={int.nome} delay={(i % 3) * 0.05}>
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors shrink-0">
                    <int.icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-white font-medium">{int.nome}</h3>
                      <span className="text-[10px] text-white/30 uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                        {int.categoria}
                      </span>
                    </div>
                    <p className="text-sm text-white/50 leading-relaxed">{int.desc}</p>
                  </div>
                </div>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
