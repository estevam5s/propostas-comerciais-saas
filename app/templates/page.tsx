import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard, GlowButton } from '@/components/landing/HoverCard';
import { LayoutTemplate, ArrowRight } from 'lucide-react';

const templates = [
  { nome: 'Agência Criativa', setor: 'Marketing & Design', desc: 'Projetos de branding, design e criação.', usos: 42, conversao: 71, cor: '#c1fbd4' },
  { nome: 'SaaS Implementation', setor: 'Tecnologia', desc: 'Implementação de software e onboarding.', usos: 38, conversao: 64, cor: '#7dd3a0' },
  { nome: 'Consultoria', setor: 'Consultoria', desc: 'Diagnóstico, plano de ação e acompanhamento.', usos: 27, conversao: 58, cor: '#a8e6cf' },
  { nome: 'Marketing Digital', setor: 'Marketing', desc: 'Mídia paga, SEO e conteúdo recorrente.', usos: 19, conversao: 66, cor: '#d4f9e0' },
  { nome: 'Recorrente', setor: 'Serviços contínuos', desc: 'Mensalidades e serviços de manutenção.', usos: 14, conversao: 82, cor: '#b8f2d4' },
  { nome: 'Construção Civil', setor: 'Engenharia', desc: 'Obras, reformas e projetos estruturais.', usos: 9, conversao: 49, cor: '#9fe6c2' },
];

export const metadata = { title: 'Templates' };

export default function TemplatesPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Templates"
        title="Modelos setoriais que"
        highlight="convertem"
        subtitle="Templates prontos para cada tipo de negócio, personalizados com sua marca e otimizados por dados de milhares de propostas."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((t, i) => (
              <HoverCard key={t.nome} delay={(i % 3) * 0.05}>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="h-11 w-11 rounded-xl flex items-center justify-center"
                    style={{ background: `${t.cor}20`, border: `1px solid ${t.cor}40` }}
                  >
                    <LayoutTemplate className="h-5 w-5" style={{ color: t.cor }} />
                  </div>
                  <span className="text-[10px] text-white/40 uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 border border-white/10">
                    {t.setor}
                  </span>
                </div>
                <h3 className="text-white font-medium mb-1">{t.nome}</h3>
                <p className="text-xs text-white/50 leading-relaxed mb-5">{t.desc}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <div className="text-[10px] text-white/40 uppercase">Usos</div>
                    <div className="text-sm text-white font-medium">{t.usos}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-white/40 uppercase">Conversão</div>
                    <div className="text-sm text-[#c1fbd4] font-medium">{t.conversao}%</div>
                  </div>
                </div>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <GlowButton href="/precos">
            Começar com templates
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </GlowButton>
        </div>
      </section>
    </MarketingShell>
  );
}
