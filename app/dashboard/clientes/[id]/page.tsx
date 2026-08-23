'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Mail,
  Phone,
  Globe,
  MapPin,
  FileText,
  Plus,
  MessageSquare,
  Calendar,
  TrendingUp,
} from 'lucide-react';
import { getClienteDetalhe, statusConfig, formatCurrency } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function ClienteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const cliente = getClienteDetalhe(id);
  const [nota, setNota] = useState(cliente?.notas ?? '');

  if (!cliente) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-white/50">Cliente não encontrado.</p>
      </div>
    );
  }

  const cfg = {
    label: cliente.status === 'ativo' ? 'Ativo' : cliente.status === 'prospecto' ? 'Prospecto' : 'Inativo',
    color: cliente.status === 'ativo' ? 'text-[#c1fbd4]' : cliente.status === 'prospecto' ? 'text-blue-300' : 'text-zinc-400',
    bg: cliente.status === 'ativo' ? 'bg-[#c1fbd4]/10 border-[#c1fbd4]/20' : cliente.status === 'prospecto' ? 'bg-blue-500/10 border-blue-500/20' : 'bg-zinc-500/10 border-zinc-500/20',
    dot: cliente.status === 'ativo' ? 'bg-[#c1fbd4]' : cliente.status === 'prospecto' ? 'bg-blue-400' : 'bg-zinc-400',
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#c1fbd4] to-[#7dd3a0] flex items-center justify-center text-black text-xl font-semibold shrink-0">
              {cliente.logo}
            </div>
            <div>
              <h1 className="font-display text-2xl text-white tracking-tight">{cliente.nome}</h1>
              <p className="text-sm text-white/50">{cliente.empresa}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border ${cfg.bg} ${cfg.color}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </span>
                <span className="text-xs text-white/40">Cliente desde jan 2026</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" />
              Enviar mensagem
            </Button>
            <Button size="sm" className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              Nova proposta
            </Button>
          </div>
        </div>

        {/* Contact info */}
        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ContactItem icon={Mail} label="E-mail" value={cliente.email} />
          <ContactItem icon={Phone} label="Telefone" value={cliente.telefone} />
          <ContactItem icon={Globe} label="Site" value={cliente.site} />
          <ContactItem icon={MapPin} label="Localização" value={`${cliente.cidade}, ${cliente.estado}`} />
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={FileText} label="Propostas" value={String(cliente.propostas)} />
        <StatCard icon={TrendingUp} label="Valor total" value={formatCurrency(cliente.valorTotal)} />
        <StatCard icon={Calendar} label="Último contato" value={new Date(cliente.ultimoContato).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} />
        <StatCard icon={TrendingUp} label="Ticket médio" value={formatCurrency(Math.round(cliente.valorTotal / cliente.propostas))} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Propostas list */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h3 className="text-white font-medium mb-4">Propostas deste cliente</h3>
          <div className="space-y-1">
            {cliente.propostasLista.length > 0 ? (
              cliente.propostasLista.map((p) => {
                const pCfg = statusConfig[p.status];
                return (
                  <a
                    key={p.id}
                    href={`/dashboard/propostas/${p.id}`}
                    className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4 text-white/40" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white truncate">{p.titulo}</div>
                      <div className="text-xs text-white/40">{p.data}</div>
                    </div>
                    <span className="text-sm text-white/70 shrink-0">{formatCurrency(p.valor)}</span>
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] border ${pCfg.bg} ${pCfg.color} shrink-0`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${pCfg.dot}`} />
                      {pCfg.label}
                    </span>
                  </a>
                );
              })
            ) : (
              <p className="text-sm text-white/40 py-4">Nenhuma proposta ainda.</p>
            )}
          </div>
        </motion.div>

        {/* Notes */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h3 className="text-white font-medium mb-4">Notas internas</h3>
          <textarea
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            rows={6}
            placeholder="Adicione observações sobre este cliente..."
            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white/80 placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors resize-none leading-relaxed"
          />
          <div className="flex justify-end mt-3">
            <Button size="sm" className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full">
              Salvar nota
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
        <Icon className="h-3.5 w-3.5 text-white/40" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-white/40">{label}</div>
        <div className="text-sm text-white/80 truncate">{value}</div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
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
