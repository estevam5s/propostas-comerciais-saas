'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Mail, Phone, MoreHorizontal } from 'lucide-react';
import { clientes, formatCurrency, type Cliente } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const statusConfig: Record<Cliente['status'], { label: string; color: string; bg: string; dot: string }> = {
  ativo: { label: 'Ativo', color: 'text-[#c1fbd4]', bg: 'bg-[#c1fbd4]/10 border-[#c1fbd4]/20', dot: 'bg-[#c1fbd4]' },
  prospecto: { label: 'Prospecto', color: 'text-blue-300', bg: 'bg-blue-500/10 border-blue-500/20', dot: 'bg-blue-400' },
  inativo: { label: 'Inativo', color: 'text-zinc-400', bg: 'bg-zinc-500/10 border-zinc-500/20', dot: 'bg-zinc-400' },
};

export default function ClientesPage() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return clientes.filter(
      (c) =>
        c.nome.toLowerCase().includes(search.toLowerCase()) ||
        c.empresa.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white tracking-tight">Clientes</h1>
          <p className="mt-1 text-sm text-white/50">
            {clientes.length} clientes · {clientes.filter((c) => c.status === 'ativo').length} ativos
          </p>
        </div>
        <Button className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5">
          <Plus className="h-4 w-4" />
          Novo cliente
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar clientes..."
          className="w-full h-10 pl-9 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c, i) => {
          const cfg = statusConfig[c.status];
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-all hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#c1fbd4] to-[#7dd3a0] flex items-center justify-center text-black font-semibold">
                    {c.logo}
                  </div>
                  <div>
                    <div className="text-sm text-white font-medium">{c.nome}</div>
                    <div className="text-xs text-white/40">{c.empresa}</div>
                  </div>
                </div>
                <button className="h-7 w-7 rounded-md hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <Mail className="h-3.5 w-3.5" />
                  {c.email}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <Phone className="h-3.5 w-3.5" />
                  {c.telefone}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <div className="text-xs text-white/40">Propostas</div>
                  <div className="text-sm text-white font-medium">{c.propostas}</div>
                </div>
                <div>
                  <div className="text-xs text-white/40">Valor total</div>
                  <div className="text-sm text-white font-medium">{formatCurrency(c.valorTotal)}</div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] border ${cfg.bg} ${cfg.color}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-sm text-white/50">Nenhum cliente encontrado</p>
        </div>
      )}
    </div>
  );
}
