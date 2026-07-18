import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard, GlowButton } from '@/components/landing/HoverCard';
import { Briefcase, MapPin, ArrowRight, Heart, Coffee, Plane, Stethoscope } from 'lucide-react';

const positions = [
  { title: 'Senior Frontend Engineer', team: 'Engenharia', location: 'Remoto (Brasil)', type: 'CLT' },
  { title: 'Product Designer', team: 'Produto', location: 'São Paulo / Remoto', type: 'CLT' },
  { title: 'Engenheiro de IA', team: 'IA', location: 'Remoto (Brasil)', type: 'CLT' },
  { title: 'Account Executive', team: 'Vendas', location: 'São Paulo', type: 'CLT' },
  { title: 'Customer Success Manager', team: 'CS', location: 'Remoto (Brasil)', type: 'CLT' },
  { title: 'Tech Lead — Backend', team: 'Engenharia', location: 'Remoto (Brasil)', type: 'CLT' },
];

const benefits = [
  { icon: Heart, title: 'Saúde completa', desc: 'Plano de saúde e odontológico para você e dependentes.' },
  { icon: Coffee, title: 'Flexibilidade total', desc: 'Horário flexível e trabalho remoto ou híbrido.' },
  { icon: Plane, title: 'VR/VA + auxílio home office', desc: 'R$ 1.200/mês em benefícios + setup completo.' },
  { icon: Stethoscope, title: 'Saúde mental', desc: 'Acesso a terapia online subsidiado pela empresa.' },
];

export const metadata = { title: 'Carreiras' };

export default function CarreirasPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Carreiras"
        title="Venha construir o futuro da"
        highlight="venda B2B"
        subtitle="Procuramos pessoas obsessas por simplicidade e focadas em impacto. Sem bureaucracy, sem ego, sem medo de errar."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl text-white mb-10">Benefícios</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((b, i) => (
              <HoverCard key={b.title} delay={i * 0.05}>
                <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
                  <b.icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                </div>
                <h3 className="text-white font-medium text-sm mb-1">{b.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{b.desc}</p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl text-white mb-10">Vagas abertas</h2>
          <div className="space-y-3">
            {positions.map((p, i) => (
              <a key={p.title} href="#" className="group block">
                <HoverCard delay={i * 0.03}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors shrink-0">
                        <Briefcase className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                      </div>
                      <div>
                        <h3 className="text-white font-medium group-hover:text-[#c1fbd4] transition-colors">{p.title}</h3>
                        <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                          <span>{p.team}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.location}</span>
                          <span>·</span>
                          <span>{p.type}</span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-[#c1fbd4] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </HoverCard>
              </a>
            ))}
          </div>
          <div className="mt-12 text-center">
            <GlowButton href="/contato">
              Não encontrou sua vaga? Envie seu currículo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </GlowButton>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
