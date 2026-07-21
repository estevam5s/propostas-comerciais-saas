'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Save, Trash2, DollarSign, CheckCircle2 } from 'lucide-react';
import { getProposal, updateProposal, deleteProposal, STATUS_LABEL, type Proposal } from '@/lib/data';

export default function PropostaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [p, setP] = useState<Proposal | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [valor, setValor] = useState('');
  const [status, setStatus] = useState<Proposal['status']>('draft');
  const [secoes, setSecoes] = useState<{ titulo: string; conteudo: string }[]>([]);

  useEffect(() => {
    getProposal(id).then((prop) => {
      if (prop) {
        setP(prop);
        setValor(String((prop.value_cents || 0) / 100));
        setStatus(prop.status);
        setSecoes(prop.content?.secoes || []);
      }
      setLoading(false);
    });
  }, [id]);

  const save = async () => {
    if (!p) return;
    setSaving(true);
    await updateProposal(p.id, {
      status,
      value_cents: Math.round(parseFloat(valor || '0') * 100),
      content: { ...p.content, secoes },
    });
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  const remove = async () => { if (p) { await deleteProposal(p.id); router.push('/dashboard/propostas'); } };

  if (loading) return <div className="flex items-center justify-center py-20 text-white/30"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  if (!p) return <div className="text-center py-20 text-white/50">Proposta não encontrada.</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => router.push('/dashboard/propostas')} className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-5"><ArrowLeft className="h-4 w-4" /> Voltar</button>

      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">{p.content?.titulo || p.title}</h1>
          <p className="text-sm text-white/45">{p.client_name || 'Sem cliente'} · criada {new Date(p.created_at).toLocaleDateString('pt-BR')}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={save} disabled={saving} className="h-9 px-4 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white text-sm font-medium flex items-center gap-2 disabled:opacity-60">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <CheckCircle2 className="h-4 w-4" /> : <Save className="h-4 w-4" />} {saved ? 'Salvo' : 'Salvar'}
          </button>
          <button onClick={remove} className="h-9 w-9 rounded-lg border border-white/12 hover:bg-red-500/10 flex items-center justify-center text-white/40 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
        </div>
      </div>

      {/* Meta */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <label className="block text-xs text-white/50 mb-1.5">Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as Proposal['status'])}
            className="w-full h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-[#a78bfa]/50">
            {(Object.keys(STATUS_LABEL) as Proposal['status'][]).map((s) => <option key={s} value={s} className="bg-[#111]">{STATUS_LABEL[s]}</option>)}
          </select>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <label className="block text-xs text-white/50 mb-1.5">Valor (R$)</label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
            <input type="number" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="0"
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-[#a78bfa]/50" />
          </div>
        </div>
      </div>

      {p.content?.resumo && (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 mb-4">
          <h3 className="text-xs text-[#c4b5fd] font-medium mb-1.5">Resumo</h3>
          <p className="text-sm text-white/60 leading-relaxed">{p.content.resumo}</p>
        </div>
      )}

      {/* Seções editáveis */}
      <div className="space-y-3">
        {secoes.length === 0 && <p className="text-sm text-white/30 text-center py-8">Esta proposta ainda não tem conteúdo gerado.</p>}
        {secoes.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <input value={s.titulo} onChange={(e) => setSecoes((arr) => arr.map((x, j) => j === i ? { ...x, titulo: e.target.value } : x))}
              className="w-full bg-transparent text-sm font-medium text-[#c4b5fd] mb-2 focus:outline-none" />
            <textarea value={s.conteudo} onChange={(e) => setSecoes((arr) => arr.map((x, j) => j === i ? { ...x, conteudo: e.target.value } : x))} rows={4}
              className="w-full bg-white/[0.02] border border-white/8 rounded-lg p-3 text-xs text-white/70 leading-relaxed focus:outline-none focus:border-[#a78bfa]/40 resize-y" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
