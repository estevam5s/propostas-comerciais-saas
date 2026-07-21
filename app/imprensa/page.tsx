import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard } from '@/components/landing/HoverCard';
import { FileText, Download, Mail, Image, Globe } from 'lucide-react';

const assets = [
  { type: 'Logo', format: 'SVG + PNG', size: '2.4 MB', icon: Image },
  { type: 'Press Kit', format: 'ZIP', size: '18 MB', icon: Download },
  { type: 'Brand Guidelines', format: 'PDF', size: '4.1 MB', icon: FileText },
  { type: 'Screenshots', format: 'PNG', size: '12 MB', icon: Globe },
];

const releases = [
  { date: '15 jul 2026', title: 'Propostas.ai levanta R$ 25M em série A liderada pela Ribbit Capital', excerpt: 'Rodada será usada para expandir operação internacional e investir em IA.' },
  { date: '08 maio 2026', title: 'Propostas.ai atinge marca de 1.000 empresas clientes ativas', excerpt: 'Plataforma ultrapassa 148 mil propostas criadas em 18 meses de operação.' },
  { date: '20 mar 2026', title: 'Propostas.ai lança geração de propostas por IA no Brasil', excerpt: 'Recurso usa LLMs proprietários para gerar propostas comerciais completas em segundos.' },
];

export const metadata = { title: 'Imprensa' };

export default function ImprensaPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Imprensa"
        title="Recursos para"
        highlight="jornalistas"
        subtitle="Materiais oficiais, logos, releases e contatos para a imprensa. Tudo em um só lugar."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl text-white mb-10">Assets da marca</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {assets.map((a, i) => (
              <HoverCard key={a.type} delay={i * 0.05}>
                <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
                  <a.icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                </div>
                <h3 className="text-white font-medium text-sm">{a.type}</h3>
                <p className="text-xs text-white/40 mt-1">{a.format} · {a.size}</p>
                <button className="mt-3 text-xs text-[#c1fbd4] hover:underline">Baixar</button>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl text-white mb-10">Releases recentes</h2>
          <div className="space-y-4">
            {releases.map((r, i) => (
              <HoverCard key={r.title} delay={i * 0.05}>
                <div className="text-xs text-white/40 mb-2">{r.date}</div>
                <h3 className="text-white font-medium mb-2">{r.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{r.excerpt}</p>
              </HoverCard>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
            <Mail className="h-6 w-6 text-[#c1fbd4] mx-auto mb-3" />
            <h3 className="text-white font-medium mb-1">Contato para imprensa</h3>
            <p className="text-sm text-white/50 mb-3">Para entrevistas, citações e materiais</p>
            <a href="mailto:imprensa@propostas-comerciais-saas.vercel.app" className="text-[#c1fbd4] hover:underline text-sm">imprensa@propostas-comerciais-saas.vercel.app</a>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
