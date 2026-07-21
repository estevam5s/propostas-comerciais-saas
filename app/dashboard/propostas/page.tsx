'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, Plus, Search, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { listProposals, deleteProposal, STATUS_LABEL, formatBRL, type Proposal } from '@/lib/data';

const STATUS_STYLE: Record<Proposal['status'], string> = {
  draft: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20',
  sent: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
  accepted: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20',
  rejected: 'text-red-300 bg-red-500/10 border-red-500/20',
  archived: 'text-zinc-500 bg-zinc-500/5 border-zinc-500/15',
};

export default function PropostasPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<'all' | Proposal['status']>('all');

  const load = async () => { setProposals(await listProposals()); setLoading(false); };
  useEffect(() => { load(); }, []);

  const remove = async (id: string) => { await deleteProposal(id); load(); };

  const filtered = proposals.filter((p) =>
    (filter === 'all' || p.status === filter) &&
    (!q || p.title.toLowerCase().includes(q.toLowerCase()) || (p.client_name || '').toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">Propostas</h1>
          <p className="text-sm text-white/45">{proposals.length} propostas no total</p>
        </div>
        <Link href="/dashboard/gerar" className="h-10 px-4 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white text-sm font-medium flex items-center gap-2">
          <Sparkles className="h-4 w-4" /> Gerar proposta
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por título ou cliente..."
            className="w-full h-10 pl-10 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#a78bfa]/50" />
        </div>
        <div className="flex gap-1.5">
          {(['all', 'draft', 'sent', 'accepted', 'rejected'] as const).map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`h-8 px-3 rounded-lg text-xs transition ${filter === s ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/70'}`}>
              {s === 'all' ? 'Todas' : STATUS_LABEL[s]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-white/30"><Loader2 className="h-6 w-6 animate-spin" /></div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] py-16 text-center">
          <FileText className="h-10 w-10 text-white/20 mx-auto mb-3" />
          <p className="text-sm text-white/40 mb-4">{proposals.length === 0 ? 'Você ainda não criou propostas.' : 'Nenhuma proposta encontrada.'}</p>
          <Link href="/dashboard/gerar" className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-white/10 hover:bg-white/15 text-sm text-white">
            <Plus className="h-4 w-4" /> Criar a primeira
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="group flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.05] p-4 transition">
              <div className="h-10 w-10 rounded-lg bg-[#a78bfa]/12 flex items-center justify-center shrink-0"><FileText className="h-4.5 w-4.5 text-[#a78bfa]" /></div>
              <Link href={`/dashboard/propostas/${p.id}`} className="flex-1 min-w-0">
                <p className="text-sm text-white font-medium truncate">{p.title}</p>
                <p className="text-xs text-white/40 truncate">{p.client_name || 'Sem cliente'} · atualizada {new Date(p.updated_at).toLocaleDateString('pt-BR')}</p>
              </Link>
              {p.value_cents > 0 && <span className="text-sm text-white/70 font-medium hidden sm:block">{formatBRL(p.value_cents)}</span>}
              <span className={`text-[11px] px-2 py-1 rounded-full border ${STATUS_STYLE[p.status]}`}>{STATUS_LABEL[p.status]}</span>
              <button onClick={() => remove(p.id)} className="h-8 w-8 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500/10 flex items-center justify-center text-white/40 hover:text-red-300 transition">
                <Trash2 className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
