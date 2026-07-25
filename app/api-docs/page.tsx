'use client';

import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverLink } from '@/components/landing/HoverCard';
import { Code, Webhook, Key, Database, Terminal, FileJson, Zap } from 'lucide-react';

const endpoints = [
  { icon: Database, title: 'Propostas', desc: 'CRUD completo de propostas comerciais.' },
  { icon: Code, title: 'Clientes', desc: 'Gerenciar contatos e empresas via API.' },
  { icon: Webhook, title: 'Webhooks', desc: 'Eventos: proposta.criada, proposta.assinada, proposta.visualizada.' },
  { icon: Key, title: 'Autenticação', desc: 'Bearer tokens com scopes por permissão.' },
  { icon: FileJson, title: 'Templates', desc: 'Listar e aplicar templates setoriais.' },
  { icon: Zap, title: 'Rate Limits', desc: '100 req/min no plano Pro, 1.000 no Enterprise.' },
];

export default function ApiDocsPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="API"
        title="API REST da"
        highlight="Propostas.ai"
        subtitle="Integre propostas, clientes e eventos ao seu sistema. Documentação completa, SDKs e exemplos."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {endpoints.map((e, i) => (
              <HoverLink key={e.title} href="#" title={e.title} description={e.desc} icon={e.icon} />
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 bg-white/5 flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#c1fbd4]" />
                <span className="text-xs text-white/40">Listar propostas</span>
              </div>
              <pre className="p-5 text-sm text-white/80 overflow-x-auto"><code>{`GET /v1/propostas?status=assinada
Authorization: Bearer sk_live_...

200 OK
{
  "data": [
    { "id": "prp_2026_0148", "valor": 24800 }
  ],
  "total": 96
}`}</code></pre>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 bg-white/5 flex items-center gap-2">
                <Webhook className="h-4 w-4 text-[#c1fbd4]" />
                <span className="text-xs text-white/40">Webhook: proposta assinada</span>
              </div>
              <pre className="p-5 text-sm text-white/80 overflow-x-auto"><code>{`POST https://seu-endpoint.com/webhook
Content-Type: application/json
X-Propostas.ai-Signature: sha256=...

{
  "event": "proposta.assinada",
  "proposta_id": "prp_2026_0148",
  "cliente": "Nimbus",
  "valor": 24800,
  "timestamp": "2026-07-15T11:23:00Z"
}`}</code></pre>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
