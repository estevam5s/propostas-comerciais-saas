import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard } from '@/components/landing/HoverCard';
import { Shield, Lock, Key, FileCheck, Server, Eye, Fingerprint, RefreshCw } from 'lucide-react';

const measures = [
  { icon: Lock, title: 'Criptografia em trânsito', desc: 'TLS 1.3 para toda comunicação.' },
  { icon: Shield, title: 'Criptografia em repouso', desc: 'AES-256 para dados armazenados.' },
  { icon: Key, title: 'SSO e SAML 2.0', desc: 'Integração com Okta, Azure AD e Google.' },
  { icon: Fingerprint, title: '2FA', desc: 'Autenticação em dois fatores obrigatória no Enterprise.' },
  { icon: FileCheck, title: 'Auditoria', desc: 'Logs completos de todas as ações.' },
  { icon: Server, title: 'Isolamento', desc: 'Isolamento por conta em infraestrutura dedicada.' },
  { icon: Eye, title: 'Monitoramento 24/7', desc: 'Detecção de anomalias em tempo real.' },
  { icon: RefreshCw, title: 'Backups automáticos', desc: 'Backups criptografados a cada 6 horas.' },
];

const certs = [
  { name: 'LGPD', desc: 'Lei 13.709/2018' },
  { name: 'SOC 2 Type II', desc: 'Em processo' },
  { name: 'ISO 27001', desc: 'Planejado Q4 2026' },
  { name: 'GDPR', desc: 'Conforme com UE' },
];

export const metadata = { title: 'Segurança' };

export default function SegurancaPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Segurança"
        title="Segurança é"
        highlight="não-negociável"
        subtitle="Sua confiança é nosso maior ativo. Aqui está como protegemos seus dados."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {measures.map((m, i) => (
              <HoverCard key={m.title} delay={(i % 4) * 0.05}>
                <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
                  <m.icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                </div>
                <h3 className="text-white font-medium text-sm">{m.title}</h3>
                <p className="text-xs text-white/50 mt-1 leading-relaxed">{m.desc}</p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl text-white mb-10">Certificações e conformidade</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {certs.map((c, i) => (
              <HoverCard key={c.name} delay={i * 0.05} className="text-center">
                <div className="text-lg font-display text-white">{c.name}</div>
                <div className="text-xs text-white/40 mt-1">{c.desc}</div>
              </HoverCard>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
            <Shield className="h-8 w-8 text-[#c1fbd4] mx-auto mb-3" />
            <h3 className="text-white font-medium mb-1">Reportar vulnerabilidade</h3>
            <p className="text-sm text-white/50 mb-3">Encontrou um problema de segurança? Temos um programa de bug bounty.</p>
            <a href="mailto:security@propostas-comerciais-saas.vercel.app" className="text-[#c1fbd4] hover:underline text-sm">security@propostas-comerciais-saas.vercel.app</a>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
