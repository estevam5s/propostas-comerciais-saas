'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Wand2, Loader2, Sparkles, AlertTriangle, ArrowRight, FileText } from 'lucide-react';
import { authFetch } from '@/lib/auth-context';
import { createProposal, updateProposal } from '@/lib/data';

type Secao = { titulo: string; conteudo: string };
type Result = { titulo: string; resumo: string; secoes: Secao[] };

const FIELDS: { key: string; label: string; placeholder: string; textarea?: boolean }[] = [
  { key: 'empresa', label: 'Sua empresa', placeholder: 'Ex.: Acme Studio' },
  { key: 'cliente', label: 'Cliente / empresa destinatária', placeholder: 'Ex.: Vertex Digital' },
  { key: 'segmento', label: 'Segmento do cliente', placeholder: 'Ex.: E-commerce B2B' },
  { key: 'dor', label: 'Dor / necessidade', placeholder: 'Qual problema o cliente quer resolver?', textarea: true },
  { key: 'escopo', label: 'Escopo desejado', placeholder: 'O que será entregue?', textarea: true },
  { key: 'valor', label: 'Faixa de investimento', placeholder: 'Ex.: R$ 40.000 a R$ 90.000' },
  { key: 'prazo', label: 'Prazo', placeholder: 'Ex.: 12 semanas' },
  { key: 'diferenciais', label: 'Diferenciais', placeholder: 'Por que escolher você?' },
];

export default function GerarPage() {
  const router = useRouter();
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ msg: string; upgrade?: boolean } | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [proposalId, setProposalId] = useState<string | null>(null);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const gerar = async () => {
    setError(null); setLoading(true); setResult(null);
    try {
      // cria a proposta primeiro (rascunho)
      const draft = await createProposal({
        title: `Proposta — ${form.cliente || 'Cliente'}`,
        client_name: form.cliente || null,
        status: 'draft',
        briefing: form,
      });
      const res = await authFetch('/api/generate', {
        method: 'POST',
        body: JSON.stringify({ briefing: form, proposal_id: draft?.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError({ msg: data.message || 'Falha ao gerar. Tente novamente.', upgrade: res.status === 402 || res.status === 429 });
        setLoading(false);
        return;
      }
      setResult(data.proposta);
      setProposalId(draft?.id || null);
      if (draft?.id) await updateProposal(draft.id, { content: data.proposta, title: data.proposta.titulo });
    } catch {
      setError({ msg: 'Erro de conexão. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-1">
        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed] flex items-center justify-center">
          <Wand2 className="h-4.5 w-4.5 text-white" />
        </div>
        <h1 className="text-2xl font-semibold text-white">Gerar proposta com IA</h1>
      </div>
      <p className="text-sm text-white/45 mb-8">Preencha o briefing e a IA da NVIDIA escreve a proposta completa em segundos.</p>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label className="block text-xs text-white/50 mb-1.5">{f.label}</label>
              {f.textarea ? (
                <textarea value={form[f.key] || ''} onChange={(e) => set(f.key, e.target.value)} placeholder={f.placeholder} rows={3}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#a78bfa]/50 resize-none" />
              ) : (
                <input value={form[f.key] || ''} onChange={(e) => set(f.key, e.target.value)} placeholder={f.placeholder}
                  className="w-full h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#a78bfa]/50" />
              )}
            </div>
          ))}

          {error && (
            <div className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <p>{error.msg}</p>
                {error.upgrade && (
                  <button onClick={() => router.push('/dashboard/assinatura')} className="mt-2 inline-flex items-center gap-1 text-white font-medium underline">
                    Ver planos <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          )}

          <button onClick={gerar} disabled={loading || !form.cliente}
            className="w-full h-11 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white font-medium text-sm hover:brightness-110 transition flex items-center justify-center gap-2 disabled:opacity-50">
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Gerando com NVIDIA AI...</> : <><Sparkles className="h-4 w-4" /> Gerar proposta</>}
          </button>
        </div>

        {/* Result */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 min-h-[400px]">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center text-white/30 py-16">
              <FileText className="h-10 w-10 mb-3" />
              <p className="text-sm">A proposta gerada aparece aqui.</p>
            </div>
          )}
          {loading && (
            <div className="h-full flex flex-col items-center justify-center text-center text-white/40 py-16">
              <Loader2 className="h-8 w-8 animate-spin text-[#a78bfa] mb-3" />
              <p className="text-sm">Escrevendo sua proposta...</p>
            </div>
          )}
          {result && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="text-lg font-semibold text-white mb-1">{result.titulo}</h2>
              <p className="text-sm text-white/50 mb-5">{result.resumo}</p>
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
                {result.secoes?.map((s, i) => (
                  <div key={i} className="rounded-lg border border-white/8 bg-white/[0.02] p-3">
                    <h3 className="text-sm font-medium text-[#c4b5fd] mb-1.5">{s.titulo}</h3>
                    <p className="text-xs text-white/60 leading-relaxed whitespace-pre-wrap">{s.conteudo}</p>
                  </div>
                ))}
              </div>
              {proposalId && (
                <button onClick={() => router.push(`/dashboard/propostas/${proposalId}`)}
                  className="mt-5 w-full h-10 rounded-lg border border-white/12 bg-white/5 hover:bg-white/10 text-sm text-white flex items-center justify-center gap-2 transition-colors">
                  Abrir no editor <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
