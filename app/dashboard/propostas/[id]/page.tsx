'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Sparkles,
  Send,
  Download,
  Eye,
  Clock,
  Check,
  Plus,
  Trash2,
  GripVertical,
  MessageSquare,
  FileText,
  PenTool,
  Share2,
  Copy,
  Loader2,
  DollarSign,
} from 'lucide-react';
import { getPropostaDetalhe, statusConfig, formatCurrency, type SecaoProposta } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function PropostaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const proposta = getPropostaDetalhe(id);
  const cfg = proposta ? statusConfig[proposta.status] : null;

  const [secoes, setSecoes] = useState<SecaoProposta[]>(proposta?.secoes ?? []);
  const [aiPrompt, setAiPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'editor' | 'comentarios' | 'historico'>('editor');
  const [novoComentario, setNovoComentario] = useState('');

  if (!proposta || !cfg) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-white/50">Proposta não encontrada.</p>
      </div>
    );
  }

  const totalValor = secoes
    .flatMap((s) => s.itens ?? [])
    .reduce((sum, item) => sum + item.valor, 0);

  const handleGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1800));
    const novaSecao: SecaoProposta = {
      id: `s${Date.now()}`,
      titulo: 'Seção gerada por IA',
      tipo: 'escopo',
      conteudo: aiPrompt,
      itens: [{ descricao: 'Item gerado pela IA', valor: 5000 }],
    };
    setSecoes([...secoes, novaSecao]);
    setAiPrompt('');
    setGenerating(false);
  };

  const removeSecao = (sid: string) => {
    setSecoes(secoes.filter((s) => s.id !== sid));
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb + header */}
      <div>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </button>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs text-white/40 font-mono">{proposta.numero}</span>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border ${cfg.bg} ${cfg.color}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                {cfg.label}
              </span>
            </div>
            <h1 className="font-display text-2xl lg:text-3xl text-white tracking-tight">
              {proposta.titulo}
            </h1>
            <p className="mt-1 text-sm text-white/50">
              {proposta.cliente} · {proposta.empresa}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Button variant="outline" size="sm" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full gap-1.5">
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Pré-visualizar</span>
            </Button>
            <Button variant="outline" size="sm" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full gap-1.5">
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Copiar link</span>
            </Button>
            <Button variant="outline" size="sm" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full gap-1.5">
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">PDF</span>
            </Button>
            <Button size="sm" className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5">
              <Send className="h-3.5 w-3.5" />
              Enviar
            </Button>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatBox icon={DollarSign} label="Valor total" value={formatCurrency(totalValor || proposta.valor)} />
        <StatBox icon={Eye} label="Visualizações" value={String(proposta.visualizacoes)} />
        <StatBox icon={Clock} label="Tempo de leitura" value={proposta.tempoLeitura} />
        <StatBox icon={PenTool} label="Validade" value={proposta.validade} />
      </div>

      {/* AI generation box */}
      <div className="rounded-2xl border border-[#c1fbd4]/20 bg-gradient-to-b from-[#c1fbd4]/[0.06] to-transparent p-5">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-lg bg-[#c1fbd4] flex items-center justify-center shrink-0">
            <Sparkles className="h-4.5 w-4.5 text-black" strokeWidth={2} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm text-white font-medium mb-1">Gerar seção com IA</h3>
            <p className="text-xs text-white/50 mb-3">
              Descreva o que você quer adicionar e a IA escreve a seção inteira.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="Ex: Adicionar seção de garantia e pós-venda..."
                className="flex-1 h-10 px-3 rounded-lg bg-black/30 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 transition-colors"
              />
              <Button
                onClick={handleGenerate}
                disabled={generating || !aiPrompt.trim()}
                className="bg-white text-black hover:bg-white/90 rounded-full gap-1.5 shrink-0"
              >
                {generating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Gerando...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Gerar
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-white/10">
        {[
          { id: 'editor', label: 'Editor', icon: FileText },
          { id: 'comentarios', label: `Comentários (${proposta.comentarios.length})`, icon: MessageSquare },
          { id: 'historico', label: 'Histórico', icon: Clock },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm border-b-2 transition-colors -mb-px ${
              activeTab === tab.id
                ? 'border-[#c1fbd4] text-white'
                : 'border-transparent text-white/50 hover:text-white/70'
            }`}
          >
            <tab.icon className="h-3.5 w-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        {activeTab === 'editor' && (
          <motion.div
            key="editor"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {secoes.map((secao, i) => (
              <SecaoEditor
                key={secao.id}
                secao={secao}
                index={i}
                onRemove={() => removeSecao(secao.id)}
              />
            ))}
            <button className="w-full rounded-xl border border-dashed border-white/15 py-4 text-sm text-white/40 hover:text-white/70 hover:border-white/25 transition-colors flex items-center justify-center gap-2">
              <Plus className="h-4 w-4" />
              Adicionar seção
            </button>
          </motion.div>
        )}

        {activeTab === 'comentarios' && (
          <motion.div
            key="comentarios"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
          >
            <div className="space-y-4 mb-6">
              {proposta.comentarios.map((c) => (
                <div key={c.id} className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#c1fbd4] to-[#7dd3a0] flex items-center justify-center text-black text-xs font-semibold shrink-0">
                    {c.autor.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-white font-medium">{c.autor}</span>
                      <span className="text-xs text-white/30">{c.timestamp}</span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">{c.texto}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-start gap-3 pt-4 border-t border-white/10">
              <div className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-white/60 shrink-0">
                VC
              </div>
              <div className="flex-1">
                <textarea
                  value={novoComentario}
                  onChange={(e) => setNovoComentario(e.target.value)}
                  placeholder="Escreva um comentário..."
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors resize-none"
                />
                <div className="flex justify-end mt-2">
                  <Button
                    size="sm"
                    disabled={!novoComentario.trim()}
                    className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Comentar
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'historico' && (
          <motion.div
            key="historico"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
          >
            <div className="relative space-y-6">
              <div className="absolute left-[15px] top-2 bottom-2 w-px bg-white/10" />
              {proposta.timeline.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="flex items-start gap-4 relative"
                >
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 z-10 ${
                    i === proposta.timeline.length - 1 ? 'bg-[#c1fbd4]' : 'bg-white/5 border border-white/10'
                  }`}>
                    {i === proposta.timeline.length - 1 ? (
                      <Check className="h-4 w-4 text-black" strokeWidth={2.5} />
                    ) : (
                      <FileText className="h-3.5 w-3.5 text-white/40" />
                    )}
                  </div>
                  <div className="pt-1">
                    <div className="text-sm text-white">{t.evento}</div>
                    <div className="text-xs text-white/40 mt-0.5">{t.timestamp}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatBox({ icon: Icon, label, value }: { icon: typeof Eye; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="h-3.5 w-3.5 text-white/40" />
        <span className="text-xs text-white/40">{label}</span>
      </div>
      <div className="text-lg font-display text-white">{value}</div>
    </div>
  );
}

function SecaoEditor({ secao, index, onRemove }: { secao: SecaoProposta; index: number; onRemove: () => void }) {
  const [content, setContent] = useState(secao.conteudo);
  const [itens, setItens] = useState(secao.itens ?? []);

  const updateItemValor = (idx: number, valor: number) => {
    setItens(itens.map((it, i) => (i === idx ? { ...it, valor } : it)));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-white/20 cursor-grab" />
          <span className="text-xs text-white/30 font-mono">0{index + 1}</span>
          <input
            type="text"
            defaultValue={secao.titulo}
            className="text-sm text-white font-medium bg-transparent border-none focus:outline-none focus:bg-white/5 rounded px-1 -mx-1"
          />
        </div>
        <button
          onClick={onRemove}
          className="h-7 w-7 rounded-md hover:bg-red-500/10 flex items-center justify-center text-white/30 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-all"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white/80 leading-relaxed focus:outline-none focus:border-white/20 transition-colors resize-none"
      />

      {itens.length > 0 && (
        <div className="mt-4 space-y-2">
          {itens.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 p-3">
              <span className="flex-1 text-sm text-white/70">{item.descricao}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/30">R$</span>
                <input
                  type="number"
                  value={item.valor}
                  onChange={(e) => updateItemValor(idx, Number(e.target.value))}
                  className="w-24 h-8 px-2 rounded-md bg-white/5 border border-white/10 text-sm text-white text-right focus:outline-none focus:border-white/20 transition-colors"
                />
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 px-1">
            <span className="text-xs text-white/40">Subtotal</span>
            <span className="text-sm text-white font-medium">
              {formatCurrency(itens.reduce((s, it) => s + it.valor, 0))}
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

