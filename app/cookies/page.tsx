'use client';

import { useState } from 'react';
import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { Check } from 'lucide-react';

const cookieTypes = [
  { name: 'Essenciais', desc: 'Necessários para o funcionamento da plataforma. Não podem ser desativados.', required: true, enabled: true },
  { name: 'Analíticos', desc: 'Nos ajudam a entender como você usa a plataforma.', required: false, enabled: true },
  { name: 'Funcionais', desc: 'Lembram suas preferências (idioma, tema, etc.).', required: false, enabled: true },
  { name: 'Marketing', desc: 'Usados para personalizar conteúdo e anúncios.', required: false, enabled: false },
];

export default function CookiesPage() {
  const [cookies, setCookies] = useState(cookieTypes);

  const toggle = (i: number) => {
    if (cookies[i].required) return;
    setCookies(cookies.map((c, idx) => (idx === i ? { ...c, enabled: !c.enabled } : c)));
  };

  return (
    <MarketingShell>
      <PageHero
        badge="Legal"
        title="Política de"
        highlight="Cookies"
        subtitle="Como usamos cookies e como você pode controlar sua privacidade."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-xs text-white/40 mb-10">Última atualização: 15 de julho de 2026</div>

          <div className="space-y-6 mb-10">
            <div>
              <h2 className="text-white font-display text-xl mb-3">O que são cookies?</h2>
              <p className="text-white/50 text-sm leading-relaxed">
                Cookies são pequenos arquivos de texto armazenados no seu navegador para melhorar sua experiência. Usamos cookies essenciais para o funcionamento da plataforma e cookies opcionais para analytics e personalização.
              </p>
            </div>
            <div>
              <h2 className="text-white font-display text-xl mb-3">Tipos de cookies</h2>
              <p className="text-white/50 text-sm leading-relaxed">
                Você pode ativar ou desativar cookies não essenciais abaixo. Cookies essenciais são necessários para o funcionamento básico da plataforma.
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-10">
            {cookies.map((c, i) => (
              <div key={c.name} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-white font-medium text-sm">{c.name}</h3>
                      {c.required && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/40">Obrigatório</span>
                      )}
                    </div>
                    <p className="text-xs text-white/50 mt-1">{c.desc}</p>
                  </div>
                  <button
                    onClick={() => toggle(i)}
                    disabled={c.required}
                    className={`relative h-6 w-11 rounded-full transition-colors ${c.enabled ? 'bg-[#c1fbd4]' : 'bg-white/10'} ${c.required ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-black transition-transform ${c.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="group w-full h-11 rounded-full bg-[#c1fbd4] text-black font-medium text-sm hover:bg-[#c1fbd4]/90 transition-colors flex items-center justify-center gap-2">
            <Check className="h-4 w-4" strokeWidth={2.5} />
            Salvar preferências
          </button>

          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-sm text-white/40">
              Dúvidas?{' '}
              <a href="/contato" className="text-[#c1fbd4] hover:underline">Fale conosco</a>.
            </p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
