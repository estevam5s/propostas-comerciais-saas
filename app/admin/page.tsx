'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard, Users, Tag, ScrollText, KeyRound, Database, Globe, MessageSquare,
  DollarSign, TrendingUp, Activity, Trash2, Plus, Loader2, Copy, Check, Download, ArrowLeft, ShieldCheck,
} from 'lucide-react';
import { authFetch, useAuth } from '@/lib/auth-context';

type Tab = 'overview' | 'users' | 'promotions' | 'logs' | 'keys' | 'backup' | 'visitors' | 'feedback';

const TABS: { id: Tab; label: string; icon: typeof Users }[] = [
  { id: 'overview', label: 'Visão geral', icon: LayoutDashboard },
  { id: 'users', label: 'Usuários', icon: Users },
  { id: 'promotions', label: 'Promoções', icon: Tag },
  { id: 'visitors', label: 'Visitantes', icon: Globe },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  { id: 'logs', label: 'Logs & Auditoria', icon: ScrollText },
  { id: 'keys', label: 'API Keys', icon: KeyRound },
  { id: 'backup', label: 'Backup', icon: Database },
];

export default function AdminPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r border-white/10 bg-black/40 flex flex-col">
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-white/10">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center"><ShieldCheck className="h-4 w-4 text-white" /></div>
          <span className="text-sm font-semibold">Admin</span>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${tab === t.id ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white hover:bg-white/5'}`}>
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <Link href="/dashboard" className="flex items-center gap-2 text-xs text-white/40 hover:text-white px-3 py-2"><ArrowLeft className="h-3.5 w-3.5" /> Voltar ao app</Link>
          <p className="px-3 text-[11px] text-white/30 mt-1 truncate">{user?.email}</p>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8 overflow-x-hidden">
        {tab === 'overview' && <Overview />}
        {tab === 'users' && <UsersTab />}
        {tab === 'promotions' && <PromotionsTab />}
        {tab === 'visitors' && <VisitorsTab />}
        {tab === 'feedback' && <SimpleTable type="feedback" title="Feedback recebido" cols={['created_at', 'type', 'name', 'email', 'message', 'page']} />}
        {tab === 'logs' && <SimpleTable type="logs" title="Logs & Auditoria" cols={['created_at', 'level', 'actor_email', 'action', 'target', 'ip']} />}
        {tab === 'keys' && <KeysTab />}
        {tab === 'backup' && <BackupTab />}
      </main>
    </div>
  );
}

function Card({ label, value, icon: Icon, hint }: { label: string; value: string; icon: typeof Users; hint?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <Icon className="h-5 w-5 text-[#a78bfa] mb-3" />
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-white/40 mt-1">{label}</div>
      {hint && <div className="text-[11px] text-white/30 mt-1">{hint}</div>}
    </div>
  );
}

function Overview() {
  const [m, setM] = useState<Record<string, number> | null>(null);
  const [dist, setDist] = useState<Record<string, number>>({});
  useEffect(() => {
    authFetch('/api/admin/overview').then((r) => r.json()).then((d) => { setM(d.metrics); setDist(d.planDistribution || {}); });
  }, []);
  if (!m) return <Loader2 className="h-6 w-6 animate-spin text-[#a78bfa]" />;
  const brl = (n: number) => `R$ ${n.toLocaleString('pt-BR')}`;
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">Visão geral</h1>
      <p className="text-sm text-white/45 mb-6">Métricas financeiras e de produto em tempo real.</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Card label="MRR" value={brl(m.mrr)} icon={DollarSign} hint="receita recorrente mensal" />
        <Card label="ARR" value={brl(m.arr)} icon={TrendingUp} hint="receita anual" />
        <Card label="ARPU" value={brl(m.arpu)} icon={Activity} hint="receita média/usuário" />
        <Card label="LTV" value={brl(m.ltv)} icon={DollarSign} hint="valor do tempo de vida" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card label="Churn" value={`${m.churn}%`} icon={TrendingUp} />
        <Card label="Assinantes pagantes" value={String(m.paying)} icon={Users} />
        <Card label="Em trial" value={String(m.trialing)} icon={Users} />
        <Card label="Cancelados" value={String(m.canceled)} icon={Users} />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card label="Usuários" value={String(m.users)} icon={Users} />
        <Card label="Propostas" value={String(m.proposals)} icon={LayoutDashboard} />
        <Card label="Gerações IA" value={String(m.generations)} icon={Activity} />
        <Card label="Visitantes" value={String(m.visitors)} icon={Globe} />
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="text-sm font-medium mb-3">Distribuição por plano (assinantes ativos)</h2>
        {Object.keys(dist).length === 0 ? <p className="text-sm text-white/30">Sem assinantes ativos ainda.</p> : (
          <div className="space-y-2">
            {Object.entries(dist).map(([slug, n]) => (
              <div key={slug} className="flex items-center gap-3">
                <span className="w-24 text-xs text-white/60 capitalize">{slug}</span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden"><div className="h-full bg-[#a78bfa]" style={{ width: `${Math.min(100, n * 20)}%` }} /></div>
                <span className="text-xs text-white/50 w-8 text-right">{n}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

type UserRow = { id: string; email: string; full_name: string | null; role: string; plan_slug: string; trial_ends_at: string | null; created_at: string; subscription: { status: string } | null };
function UsersTab() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(() => { authFetch('/api/admin/users').then((r) => r.json()).then((d) => { setUsers(d.users || []); setLoading(false); }); }, []);
  useEffect(() => { load(); }, [load]);
  const del = async (id: string) => { if (confirm('Excluir este usuário e liberar o e-mail? Ação irreversível.')) { await authFetch(`/api/admin/users?id=${id}`, { method: 'DELETE' }); load(); } };
  const setPlan = async (id: string, plan_slug: string) => { await authFetch('/api/admin/users', { method: 'PATCH', body: JSON.stringify({ id, plan_slug }) }); load(); };

  if (loading) return <Loader2 className="h-6 w-6 animate-spin text-[#a78bfa]" />;
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">Usuários</h1>
      <p className="text-sm text-white/45 mb-6">{users.length} usuários. Gerencie plano, papel e exclusão (libera o e-mail).</p>
      <div className="rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/[0.03] text-white/50 text-xs"><tr>
            <th className="text-left p-3">E-mail</th><th className="text-left p-3">Nome</th><th className="text-left p-3">Papel</th><th className="text-left p-3">Plano</th><th className="text-left p-3">Status</th><th className="p-3"></th>
          </tr></thead>
          <tbody className="divide-y divide-white/5">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-white/[0.02]">
                <td className="p-3 text-white/80">{u.email}</td>
                <td className="p-3 text-white/60">{u.full_name || '—'}</td>
                <td className="p-3">{u.role === 'admin' ? <span className="text-[11px] text-[#c4b5fd] bg-[#a78bfa]/15 px-2 py-0.5 rounded">admin</span> : <span className="text-white/40 text-xs">user</span>}</td>
                <td className="p-3">
                  <select value={u.plan_slug} onChange={(e) => setPlan(u.id, e.target.value)} className="bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-white">
                    {['inicial', 'starter', 'pro', 'enterprise', 'vitalicio'].map((s) => <option key={s} value={s} className="bg-[#111]">{s}</option>)}
                  </select>
                </td>
                <td className="p-3 text-xs text-white/50">{u.subscription?.status || '—'}</td>
                <td className="p-3 text-right"><button onClick={() => del(u.id)} className="text-white/30 hover:text-red-300"><Trash2 className="h-4 w-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type Promo = { id: string; code: string; discount_type: string; discount_value: number; active: boolean; created_at: string };
function PromotionsTab() {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [code, setCode] = useState(''); const [value, setValue] = useState('');
  const [type, setType] = useState('percent'); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const load = useCallback(() => { authFetch('/api/admin/promotions').then((r) => r.json()).then((d) => setPromos(d.promotions || [])); }, []);
  useEffect(() => { load(); }, [load]);
  const create = async () => {
    setBusy(true); setErr('');
    const r = await authFetch('/api/admin/promotions', { method: 'POST', body: JSON.stringify({ code, discount_type: type, discount_value: Number(value) }) });
    const d = await r.json(); if (r.ok) { setCode(''); setValue(''); load(); } else setErr(d.message || d.error || 'Erro');
    setBusy(false);
  };
  const del = async (id: string) => { await authFetch(`/api/admin/promotions?id=${id}`, { method: 'DELETE' }); load(); };
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">Promoções &amp; Cupons</h1>
      <p className="text-sm text-white/45 mb-6">Cupons criados no Stripe e aplicáveis no checkout.</p>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 mb-6 flex flex-wrap items-end gap-3">
        <div><label className="block text-xs text-white/50 mb-1">Código</label><input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="BLACKFRIDAY" className="h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm" /></div>
        <div><label className="block text-xs text-white/50 mb-1">Tipo</label><select value={type} onChange={(e) => setType(e.target.value)} className="h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm"><option value="percent" className="bg-[#111]">% desconto</option><option value="amount" className="bg-[#111]">R$ desconto</option></select></div>
        <div><label className="block text-xs text-white/50 mb-1">Valor</label><input value={value} onChange={(e) => setValue(e.target.value)} placeholder={type === 'percent' ? '20' : '50'} className="h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm w-24" /></div>
        <button onClick={create} disabled={busy || !code || !value} className="h-9 px-4 rounded-lg bg-[#a78bfa] text-white text-sm flex items-center gap-2 disabled:opacity-50">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Criar</button>
        {err && <span className="text-xs text-amber-300">{err}</span>}
      </div>
      <div className="space-y-2">
        {promos.map((p) => (
          <div key={p.id} className="flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.03] p-3">
            <code className="text-sm text-white font-mono">{p.code}</code>
            <span className="text-xs text-white/50">{p.discount_type === 'percent' ? `${p.discount_value}%` : `R$ ${p.discount_value}`}</span>
            <span className={`text-[11px] px-2 py-0.5 rounded ${p.active ? 'text-emerald-300 bg-emerald-500/10' : 'text-white/30 bg-white/5'}`}>{p.active ? 'ativo' : 'inativo'}</span>
            <span className="ml-auto text-xs text-white/30">{new Date(p.created_at).toLocaleDateString('pt-BR')}</span>
            {p.active && <button onClick={() => del(p.id)} className="text-white/30 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>}
          </div>
        ))}
        {promos.length === 0 && <p className="text-sm text-white/30">Nenhuma promoção ainda.</p>}
      </div>
    </div>
  );
}

function VisitorsTab() {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  useEffect(() => { authFetch('/api/admin/data?type=visitors&limit=300').then((r) => r.json()).then((d) => setRows(d.rows || [])); }, []);
  const byCountry: Record<string, number> = {};
  for (const r of rows) { const c = (r.country as string) || 'Desconhecido'; byCountry[c] = (byCountry[c] || 0) + 1; }
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">Visitantes</h1>
      <p className="text-sm text-white/45 mb-6">{rows.length} visitas registradas (geolocalizadas por IP).</p>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-sm font-medium mb-3 flex items-center gap-2"><Globe className="h-4 w-4 text-[#a78bfa]" /> Por país</h2>
          <div className="space-y-2">
            {Object.entries(byCountry).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([c, n]) => (
              <div key={c} className="flex items-center gap-3"><span className="w-32 text-xs text-white/60 truncate">{c}</span><div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden"><div className="h-full bg-[#a78bfa]" style={{ width: `${Math.min(100, (n / rows.length) * 100)}%` }} /></div><span className="text-xs text-white/40 w-8 text-right">{n}</span></div>
            ))}
            {rows.length === 0 && <p className="text-sm text-white/30">Sem visitas ainda.</p>}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-sm font-medium mb-3">Últimas visitas</h2>
          <div className="space-y-1.5 max-h-80 overflow-y-auto text-xs">
            {rows.slice(0, 40).map((r, i) => (
              <div key={i} className="flex items-center gap-2 text-white/50"><span className="text-white/70">{(r.city as string) || '—'}, {(r.country as string) || '—'}</span><span className="text-white/30">·</span><span>{r.path as string}</span><span className="ml-auto text-white/25">{r.device as string}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SimpleTable({ type, title, cols }: { type: string; title: string; cols: string[] }) {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  useEffect(() => { authFetch(`/api/admin/data?type=${type}&limit=300`).then((r) => r.json()).then((d) => setRows(d.rows || [])); }, [type]);
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">{title}</h1>
      <p className="text-sm text-white/45 mb-6">{rows.length} registros.</p>
      <div className="rounded-2xl border border-white/10 overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-white/[0.03] text-white/50"><tr>{cols.map((c) => <th key={c} className="text-left p-3">{c}</th>)}</tr></thead>
          <tbody className="divide-y divide-white/5">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">{cols.map((c) => <td key={c} className="p-3 text-white/60 max-w-xs truncate">{c.includes('created') && r[c] ? new Date(r[c] as string).toLocaleString('pt-BR') : String(r[c] ?? '—')}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type ApiKey = { id: string; name: string; prefix: string; scopes: string[]; last_used_at: string | null; revoked_at: string | null; created_at: string };
function KeysTab() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [name, setName] = useState(''); const [newKey, setNewKey] = useState<string | null>(null); const [copied, setCopied] = useState(false);
  const load = useCallback(() => { authFetch('/api/admin/keys').then((r) => r.json()).then((d) => setKeys(d.keys || [])); }, []);
  useEffect(() => { load(); }, [load]);
  const create = async () => { const r = await authFetch('/api/admin/keys', { method: 'POST', body: JSON.stringify({ name: name || 'Admin key', scopes: ['read', 'write'] }) }); const d = await r.json(); if (r.ok) { setNewKey(d.key); setName(''); load(); } };
  const revoke = async (id: string) => { await authFetch(`/api/admin/keys?id=${id}`, { method: 'DELETE' }); load(); };
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">API Keys (admin)</h1>
      <p className="text-sm text-white/45 mb-6">Chaves para acesso programático à API admin (header <code className="text-[#c4b5fd]">x-api-key</code>).</p>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 mb-6">
        <div className="flex gap-2"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome da chave" className="flex-1 h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm" /><button onClick={create} className="h-9 px-4 rounded-lg bg-[#a78bfa] text-white text-sm flex items-center gap-2"><Plus className="h-4 w-4" /> Gerar</button></div>
        {newKey && <div className="mt-3 rounded-lg border border-[#a78bfa]/30 bg-[#a78bfa]/10 p-3 flex items-center gap-2"><code className="flex-1 text-xs font-mono text-white truncate">{newKey}</code><button onClick={() => { navigator.clipboard.writeText(newKey); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center">{copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}</button></div>}
      </div>
      <div className="space-y-2">
        {keys.map((k) => (
          <div key={k.id} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3">
            <span className="text-sm text-white">{k.name}</span><code className="text-[11px] text-white/40 font-mono">{k.prefix}•••</code>
            {k.revoked_at && <span className="text-[10px] text-red-300 bg-red-500/10 px-1.5 rounded">revogada</span>}
            <span className="ml-auto text-xs text-white/30">{new Date(k.created_at).toLocaleDateString('pt-BR')}</span>
            {!k.revoked_at && <button onClick={() => revoke(k.id)} className="text-white/30 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>}
          </div>
        ))}
      </div>
    </div>
  );
}

function BackupTab() {
  const [msg, setMsg] = useState('');
  const doExport = async () => {
    const r = await authFetch('/api/admin/backup');
    const blob = await r.blob(); const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `propostas-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  const doImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const text = await file.text(); const json = JSON.parse(text);
    const r = await authFetch('/api/admin/backup', { method: 'POST', body: JSON.stringify(json) });
    const d = await r.json(); setMsg(r.ok ? `Restaurado: ${JSON.stringify(d.restored)}` : (d.error || 'Erro'));
  };
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">Backup &amp; Restore</h1>
      <p className="text-sm text-white/45 mb-6">Exporte um snapshot ou restaure configurações (planos, promoções, templates).</p>
      <div className="flex gap-3">
        <button onClick={doExport} className="h-10 px-4 rounded-lg bg-[#a78bfa] text-white text-sm flex items-center gap-2"><Download className="h-4 w-4" /> Exportar snapshot</button>
        <label className="h-10 px-4 rounded-lg border border-white/12 text-sm flex items-center gap-2 cursor-pointer hover:bg-white/5"><Database className="h-4 w-4" /> Importar<input type="file" accept="application/json" onChange={doImport} className="hidden" /></label>
      </div>
      {msg && <p className="mt-4 text-xs text-white/50">{msg}</p>}
    </div>
  );
}
