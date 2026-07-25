import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverCard } from '@/components/landing/HoverCard';
import { ArrowUpRight, Clock } from 'lucide-react';

const posts = [
  { title: 'Como aumentar sua taxa de conversão de propostas em 40%', category: 'Vendas', date: '15 jul 2026', readTime: '8 min', excerpt: 'Estratégias práticas para estruturar propostas que fecham mais negócios.' },
  { title: 'IA na venda B2B: o que funciona e o que é hype', category: 'IA', date: '10 jul 2026', readTime: '12 min', excerpt: 'Um panorama honesto de onde a IA gera valor real no processo comercial.' },
  { title: '5 templates de proposta que convertem (com exemplos)', category: 'Templates', date: '03 jul 2026', readTime: '6 min', excerpt: 'Análise de templates reais que alcançaram mais de 70% de conversão.' },
  { title: 'Assinatura digital: guia completo para 2026', category: 'Legal', date: '28 jun 2026', readTime: '10 min', excerpt: 'Tudo sobre validade jurídica, ICP-Brasil e Lei 14.063/2020.' },
  { title: 'CRM de vendas: do zero ao primeiro milhão', category: 'CRM', date: '20 jun 2026', readTime: '15 min', excerpt: 'Como estruturar seu funil comercial do zero, sem complicação.' },
  { title: 'Analytics de propostas: as métricas que importam', category: 'Analytics', date: '12 jun 2026', readTime: '7 min', excerpt: 'Quais números acompanhar para entender por que você perde vendas.' },
];

export const metadata = { title: 'Blog' };

export default function BlogPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Blog"
        title="Insights sobre"
        highlight="vendas e propostas"
        subtitle="Artigos práticos sobre vendas B2B, IA, templates e analytics — escritos por quem está no campo todos os dias."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((p, i) => (
              <a key={p.title} href="#" className="group block">
                <HoverCard delay={(i % 3) * 0.05} className="h-full">
                  <div className="h-40 rounded-xl bg-gradient-to-br from-white/[0.04] to-transparent border border-white/5 mb-4 flex items-center justify-center group-hover:border-[#c1fbd4]/20 transition-colors">
                    <span className="text-3xl font-display text-white/10 group-hover:text-[#c1fbd4]/20 transition-colors">{p.category[0]}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-xs text-white/40">
                    <span className="text-[#c1fbd4]">{p.category}</span>
                    <span>·</span>
                    <span>{p.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {p.readTime}</span>
                  </div>
                  <h3 className="text-white font-medium leading-snug group-hover:text-[#c1fbd4] transition-colors flex items-start gap-1.5">
                    {p.title}
                    <ArrowUpRight className="h-4 w-4 text-white/30 group-hover:text-[#c1fbd4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
                  </h3>
                  <p className="mt-2 text-sm text-white/50 leading-relaxed">{p.excerpt}</p>
                </HoverCard>
              </a>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
