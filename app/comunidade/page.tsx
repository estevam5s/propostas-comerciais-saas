import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard, GlowButton } from '@/components/landing/HoverCard';
import { Users, MessageSquare, Lightbulb, ArrowRight, Star, Heart } from 'lucide-react';

const features = [
  { icon: MessageSquare, title: 'Discussões', desc: 'Tire dúvidas e compartilhe estratégias com outros vendedores.' },
  { icon: Lightbulb, title: 'Sugestões', desc: 'Vote em novos recursos e influencie o roadmap da Propostas.ai.' },
  { icon: Users, title: 'Eventos', desc: 'Meetups online e presenciais para a comunidade Propostas.ai.' },
  { icon: Star, title: 'Templates da comunidade', desc: 'Compartilhe e use templates criados por outros usuários.' },
];

const topics = [
  { title: 'Como estruturar proposta de consultoria?', replies: 24, author: 'Marina C.', tag: 'Templates' },
  { title: 'Melhor fluxo de follow-up para propostas?', replies: 18, author: 'Rafael A.', tag: 'Vendas' },
  { title: 'Integração com Pipedrive — tutorial', replies: 31, author: 'Júlia M.', tag: 'Integrações' },
  { title: 'Taxa de conversão: o que é bom?', replies: 42, author: 'Pedro V.', tag: 'Analytics' },
  { title: 'Automações que mudaram meu jogo', replies: 27, author: 'Camila R.', tag: 'Automações' },
];

export const metadata = { title: 'Comunidade' };

export default function ComunidadePage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Comunidade"
        title="Junte-se a milhares de"
        highlight="vendedores"
        subtitle="Uma comunidade ativa para compartilhar estratégias, templates e aprender com quem vende todos os dias."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <HoverCard key={f.title} delay={i * 0.05}>
                <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
                  <f.icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                </div>
                <h3 className="text-white font-medium text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{f.desc}</p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl text-white">Tópicos recentes</h2>
            <GlowButton href="#" variant="secondary">
              Ver todos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </GlowButton>
          </div>
          <div className="space-y-3">
            {topics.map((t, i) => (
              <a key={i} href="#" className="group block">
                <HoverCard delay={i * 0.03}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium group-hover:text-[#c1fbd4] transition-colors">{t.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                        <span className="text-[#c1fbd4]">{t.tag}</span>
                        <span>·</span>
                        <span>{t.author}</span>
                        <span>·</span>
                        <span>{t.replies} respostas</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-[#c1fbd4] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </HoverCard>
              </a>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
