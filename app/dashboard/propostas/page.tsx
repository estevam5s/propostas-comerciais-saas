'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Eye,
  Clock,
  FileText,
  Sparkles,
} from 'lucide-react';
import {
  propostas,
  statusConfig,
  formatCurrency,
  type PropostaStatus,
} from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const statusFilters: { label: string; value: PropostaStatus | 'todas' }[] = [
  { label: 'Todas', value: 'todas' },
  { label: 'Rascunho', value: 'rascunho' },
  { label: 'Enviada', value: 'enviada' },
  { label: 'Visualizada', value: 'visualizada' },
  { label: 'Assinada', value: 'assinada' },
  { label: 'Recusada', value: 'recusada' },
];

export default function PropostasPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<PropostaStatus | 'todas'>('todas');

  const filtered = useMemo(() => {
    return propostas.filter((p) => {
      const matchSearch =
        p.titulo.toLowerCase().includes(search.toLowerCase()) ||
        p.empresa.toLowerCase().includes(search.toLowerCase()) ||
        p.numero.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === 'todas' || p.status === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white tracking-tight">
            Propostas
          </h1>
          <p className="mt-1 text-sm text-white/50">
            {propostas.length} propostas no total · {propostas.filter((p) => p.status === 'assinada').length} assinadas
          </p>
        </div>
        <Button
          className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5"
        >
          <Sparkles className="h-4 w-4" />
          Nova proposta com IA
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por título, cliente ou número..."
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
          {statusFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                filter === f.value
                  ? 'bg-white/10 text-white border border-white/15'
                  : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden"
      >
        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 text-left">
                <th className="px-6 py-3 text-xs font-medium text-white/40 uppercase tracking-wider">Proposta</th>
                <th className="px-6 py-3 text-xs font-medium text-white/40 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-xs font-medium text-white/40 uppercase tracking-wider">Valor</th>
                <th className="px-6 py-3 text-xs font-medium text-white/40 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-medium text-white/40 uppercase tracking-wider">Views</th>
                <th className="px-6 py-3 text-xs font-medium text-white/40 uppercase tracking-wider">Atualizada</th>
                <th className="px-6 py-3 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => {
                const cfg = statusConfig[p.status];
                return (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] cursor-pointer group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          <FileText className="h-4 w-4 text-white/40" />
                        </div>
                        <div>
                          <div className="text-sm text-white font-medium">{p.titulo}</div>
                          <div className="text-xs text-white/40">{p.numero}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-white">{p.cliente}</div>
                      <div className="text-xs text-white/40">{p.empresa}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-medium">
                      {formatCurrency(p.valor)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border ${cfg.bg} ${cfg.color}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                        {cfg.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {p.visualizacoes > 0 ? (
                        <span className="flex items-center gap-1.5 text-xs text-white/60">
                          <Eye className="h-3.5 w-3.5" />
                          {p.visualizacoes} · {p.tempoLeitura}
                        </span>
                      ) : (
                        <span className="text-xs text-white/30">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs text-white/50">
                      {new Date(p.atualizadaEm).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                    </td>
                    <td className="px-6 py-4">
                      <button className="h-7 w-7 rounded-md hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-white/5">
          {filtered.map((p) => {
            const cfg = statusConfig[p.status];
            return (
              <div key={p.id} className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white font-medium">{p.titulo}</div>
                    <div className="text-xs text-white/40">{p.numero} · {p.empresa}</div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] border ${cfg.bg} ${cfg.color} shrink-0`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                    {cfg.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white font-medium">{formatCurrency(p.valor)}</span>
                  {p.visualizacoes > 0 && (
                    <span className="flex items-center gap-1 text-xs text-white/50">
                      <Eye className="h-3 w-3" /> {p.visualizacoes}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
              <FileText className="h-5 w-5 text-white/30" />
            </div>
            <p className="text-sm text-white/50">Nenhuma proposta encontrada</p>
            <p className="text-xs text-white/30 mt-1">Tente ajustar a busca ou os filtros</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
