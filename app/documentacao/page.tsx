'use client';

import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { HoverLink } from '@/components/landing/HoverCard';
import { BookOpen, Code, Webhook, Key, Database, Terminal, Layers, GitBranch, Users } from 'lucide-react';

const docs = [
  { icon: BookOpen, title: 'Introdução', desc: 'Conceitos básicos e visão geral da plataforma.' },
  { icon: Terminal, title: 'Autenticação', desc: 'Como autenticar requisições com API keys.' },
  { icon: Database, title: 'Propostas', desc: 'Criar, listar, atualizar e enviar propostas.' },
  { icon: Users, title: 'Clientes', desc: 'Gerenciar contatos e empresas.' },
  { icon: Layers, title: 'Templates', desc: 'Listar e usar templates setoriais.' },
  { icon: Webhook, title: 'Webhooks', desc: 'Receba eventos em tempo real.' },
  { icon: Key, title: 'Permissões', desc: 'Scopes e roles da API.' },
  { icon: GitBranch, title: 'Versionamento', desc: 'Política de versões e changelog.' },
];

export default function DocumentacaoPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Documentação"
        title="Documentação para"
        highlight="desenvolvedores"
        subtitle="Tudo que você precisa para integrar a Propostas.ai ao seu stack — API REST, webhooks e SDKs."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {docs.map((d, i) => (
              <HoverLink key={d.title} href="#" title={d.title} description={d.desc} icon={d.icon} />
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-xs text-white/40 ml-2">Exemplo: criar proposta via API</span>
            </div>
            <pre className="p-6 text-sm text-white/80 overflow-x-auto leading-relaxed"><code>{`curl -X POST https://api.propostas-comerciais-saas.vercel.app/v1/propostas \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "cliente_id": "cli_abc123",
    "template": "agencia-criativa",
    "prompt": "Redesign de marca para Acme Studios",
    "valor": 24800
  }'

# Resposta
{
  "id": "prp_2026_0148",
  "status": "rascunho",
  "url": "https://app.propostas-comerciais-saas.vercel.app/p/prp_2026_0148"
}`}</code></pre>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
