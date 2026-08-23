'use client';

import { useEffect, useState } from 'react';
import { Terminal, Plus, Trash2, Copy, Check, Loader2, KeyRound, AlertTriangle } from 'lucide-react';
import { authFetch } from '@/lib/auth-context';

type Token = { id: string; name: string; prefix: string; last_used_at: string | null; expires_at: string | null; revoked_at: string | null; created_at: string };

export default function CliPage() {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [newToken, setNewToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const r = await authFetch('/api/cli/token');
    const d = await r.json();
    setTokens(d.tokens || []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const create = async () => {
    setCreating(true); setError(''); setNewToken(null);
    const r = await authFetch('/api/cli/token', { method: 'POST', body: JSON.stringify({ name: name || 'CLI token' }) });
    const d = await r.json();
    if (r.ok) { setNewToken(d.token); setName(''); load(); }
    else setError(d.message || d.error || 'Erro ao criar token.');
    setCreating(false);
  };

  const revoke = async (id: string) => {
    await authFetch(`/api/cli/token?id=${id}`, { method: 'DELETE' });
    load();
  };

  const copy = (t: string) => { navigator.clipboard.writeText(t); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-1">
        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed] flex items-center justify-center"><Terminal className="h-4.5 w-4.5 text-white" /></div>
        <h1 className="text-2xl font-semibold text-white">API &amp; CLI</h1>
      </div>
      <p className="text-sm text-white/45 mb-8">Gere propostas direto do terminal. Crie um token e conecte a CLI ao seu fluxo de dev.</p>

      {/* Criar token */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 mb-6">
        <h2 className="text-sm font-medium text-white mb-3 flex items-center gap-2"><KeyRound className="h-4 w-4 text-[#a78bfa]" /> Novo token</h2>
        <div className="flex gap-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome do token (ex.: laptop-dev)"
            className="flex-1 h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#a78bfa]/50" />
          <button onClick={create} disabled={creating} className="h-10 px-4 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white text-sm font-medium flex items-center gap-2 disabled:opacity-60">
            {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Criar
          </button>
        </div>
        {error && <div className="mt-3 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-200 flex items-center gap-2"><AlertTriangle className="h-3.5 w-3.5" /> {error}</div>}
        {newToken && (
          <div className="mt-3 rounded-lg border border-[#a78bfa]/30 bg-[#a78bfa]/10 p-3">
            <p className="text-[11px] text-[#c4b5fd] mb-1.5">Copie agora — o token não será exibido novamente:</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs text-white font-mono bg-black/40 rounded px-2 py-1.5 truncate">{newToken}</code>
              <button onClick={() => copy(newToken)} className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/15 flex items-center justify-center">{copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-white/70" />}</button>
            </div>
          </div>
        )}
      </div>

      {/* Lista de tokens */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 mb-6">
        <h2 className="text-sm font-medium text-white mb-3">Seus tokens</h2>
        {loading ? <div className="text-white/30 text-sm py-6 text-center">Carregando...</div>
          : tokens.length === 0 ? <div className="text-white/30 text-sm py-6 text-center">Nenhum token ainda.</div>
          : (
            <div className="divide-y divide-white/5">
              {tokens.map((t) => (
                <div key={t.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm text-white flex items-center gap-2">{t.name} {t.revoked_at && <span className="text-[10px] text-red-300 bg-red-500/10 px-1.5 py-0.5 rounded">revogado</span>}</p>
                    <p className="text-[11px] text-white/35 font-mono">{t.prefix}••• · criado {new Date(t.created_at).toLocaleDateString('pt-BR')}{t.last_used_at ? ` · usado ${new Date(t.last_used_at).toLocaleDateString('pt-BR')}` : ''}</p>
                  </div>
                  {!t.revoked_at && (
                    <button onClick={() => revoke(t.id)} className="h-8 w-8 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-white/40 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
                  )}
                </div>
              ))}
            </div>
          )}
      </div>

      {/* Exemplo de uso */}
      <div className="rounded-2xl border border-white/10 bg-black/40 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-white/10 text-xs text-white/40 font-mono">Exemplo — gerar via API</div>
        <pre className="p-4 text-[12px] text-white/70 font-mono overflow-x-auto leading-relaxed">{`curl -X POST https://propostas-comerciais-saas.vercel.app/api/cli/generate \\
  -H "Authorization: Bearer pcli_SEU_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "briefing": {
      "cliente": "Vertex Digital",
      "segmento": "E-commerce B2B",
      "escopo": "Implementação de plataforma",
      "valor": "R$ 80.000"
    }
  }'`}</pre>
      </div>
    </div>
  );
}
