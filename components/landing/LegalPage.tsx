import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';

export function LegalPage({
  badge,
  title,
  highlight,
  subtitle,
  sections,
  lastUpdated,
}: {
  badge: string;
  title: string;
  highlight?: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
  lastUpdated: string;
}) {
  return (
    <MarketingShell>
      <PageHero badge={badge} title={title} highlight={highlight} subtitle={subtitle} />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-xs text-white/40 mb-10">
            Última atualização: {lastUpdated}
          </div>
          <div className="space-y-8">
            {sections.map((s, i) => (
              <div key={i} className="group">
                <h2 className="text-white font-display text-xl mb-3 flex items-baseline gap-2">
                  <span className="text-[#c1fbd4]/40 text-sm font-mono">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.heading}
                </h2>
                <p className="text-white/50 text-sm leading-relaxed pl-7">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-sm text-white/40">
              Dúvidas sobre este documento?{' '}
              <a href="/contato" className="text-[#c1fbd4] hover:underline">
                Fale conosco
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
