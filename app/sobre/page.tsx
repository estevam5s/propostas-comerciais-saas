import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard } from '@/components/landing/HoverCard';
import { Target, Eye, Heart, Users, Globe, Sparkles } from 'lucide-react';

const values = [
  { icon: Sparkles, title: 'Simplicidade acima de tudo', desc: 'Software não precisa ser complicado para ser poderoso.' },
  { icon: Heart, title: 'Cliente no centro', desc: 'Cada decisão começa com a pergunta: isso ajuda nosso cliente?' },
  { icon: Eye, title: 'Transparência radical', desc: 'Roadmap aberto, preços claros, comunicação honesta.' },
  { icon: Target, title: 'Foco em resultados', desc: 'Não construímos recursos por moda. Construímos para converter.' },
];

const stats = [
  { value: '1.280+', label: 'Empresas ativas' },
  { value: '148k', label: 'Propostas criadas' },
  { value: '64%', label: 'Conversão média' },
  { value: '12', label: 'Países' },
];

export const metadata = { title: 'Sobre' };

export default function SobrePage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Sobre nós"
        title="Estamos construindo o futuro da"
        highlight="venda B2B"
        subtitle="A Propostas.ai nasceu de uma frustração simples: criar propostas comerciais não deveria levar horas. Hoje, milhares de empresas usam nossa plataforma para vender mais e melhor."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <HoverCard key={s.label} delay={i * 0.05} className="text-center">
                <div className="text-4xl font-display text-white tracking-tight">{s.value}</div>
                <div className="text-sm text-white/40 mt-1">{s.label}</div>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl text-white mb-10">Nossos valores</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <HoverCard key={v.title} delay={i * 0.05}>
                <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
                  <v.icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                </div>
                <h3 className="text-white font-medium mb-2">{v.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{v.desc}</p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
