'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  Eye,
  Clock,
  CheckCircle2,
  FileText,
  DollarSign,
  ArrowUpRight,
} from 'lucide-react';
import {
  kpis,
  serieMensal,
  distribuicaoStatus,
  topTemplates,
  formatCurrency,
} from '@/lib/mock-data';

export default function AnalyticsPage() {
  const maxPropostas = Math.max(...serieMensal.map((d) => d.propostas));
  const maxValor = Math.max(...serieMensal.map((d) => d.valor));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-white tracking-tight">Analytics</h1>
        <p className="mt-1 text-sm text-white/50">
          Acompanhe o desempenho das suas propostas em tempo real.
        </p>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Eye} label="Visualizações no mês" value={String(kpis.visualizacoesMes)} change="+18%" />
        <StatCard icon={Clock} label="Tempo médio de leitura" value={kpis.tempoMedio} change="-12%" positive />
        <StatCard icon={CheckCircle2} label="Taxa de conversão" value={`${kpis.taxaConversao}%`} change="+4%" />
        <StatCard icon={DollarSign} label="Valor em pipeline" value={formatCurrency(kpis.valorPipeline)} change="+22%" />
      </div>

      {/* Revenue chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white font-medium">Receita gerada</h3>
            <p className="text-xs text-white/40 mt-0.5">Valor fechado por mês</p>
          </div>
          <span className="text-xs text-[#c1fbd4] flex items-center gap-1">
            <ArrowUpRight className="h-3 w-3" />
            +24% vs. mês anterior
          </span>
        </div>
        <div className="flex items-end justify-between gap-2 sm:gap-4 h-56">
          {serieMensal.map((d, i) => (
            <div key={d.mes} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <span className="text-[10px] text-white/40 mb-1">
                {d.valor >= 1000 ? `R$ ${(d.valor / 1000).toFixed(0)}k` : `R$ ${d.valor}`}
              </span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.valor / maxValor) * 100}%` }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: 'easeOut' }}
                className="w-full max-w-[32px] rounded-t-md bg-gradient-to-t from-[#7dd3a0]/40 to-[#c1fbd4] relative group"
              >
                <div className="absolute inset-0 rounded-t-md bg-[#c1fbd4] opacity-0 group-hover:opacity-30 transition-opacity" />
              </motion.div>
              <span className="text-[10px] text-white/40">{d.mes}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Two columns: status + top templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Status distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h3 className="text-white font-medium mb-1">Distribuição por status</h3>
          <p className="text-xs text-white/40 mb-6">Funil de propostas</p>
          <div className="space-y-4">
            {distribuicaoStatus.map((d, i) => {
              const total = distribuicaoStatus.reduce((s, x) => s + x.valor, 0);
              const pct = (d.valor / total) * 100;
              return (
                <div key={d.status}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="flex items-center gap-2 text-xs text-white/60">
                      <span className="h-2 w-2 rounded-full" style={{ background: d.cor }} />
                      {d.status}
                    </span>
                    <span className="text-xs text-white font-medium">
                      {d.valor} · {pct.toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: d.cor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Top templates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h3 className="text-white font-medium mb-1">Top templates</h3>
          <p className="text-xs text-white/40 mb-6">Por taxa de conversão</p>
          <div className="space-y-3">
            {topTemplates.map((t, i) => (
              <div key={t.nome} className="flex items-center gap-3">
                <span className="text-xs text-white/30 font-mono w-4">0{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white">{t.nome}</span>
                    <span className="text-xs text-[#c1fbd4] font-medium">{t.conversao}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${t.conversao}%` }}
                      transition={{ duration: 0.7, delay: 0.3 + i * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#7dd3a0] to-[#c1fbd4]"
                    />
                  </div>
                </div>
                <span className="text-xs text-white/40 w-12 text-right">{t.usos} usos</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Propostas + assinadas dual chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white font-medium">Propostas vs. Assinadas</h3>
            <p className="text-xs text-white/40 mt-0.5">Evolução mensal</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-white/60">
              <span className="h-2 w-2 rounded-sm bg-white/30" /> Criadas
            </span>
            <span className="flex items-center gap-1.5 text-white/60">
              <span className="h-2 w-2 rounded-sm bg-[#c1fbd4]" /> Assinadas
            </span>
          </div>
        </div>
        <div className="flex items-end justify-between gap-2 sm:gap-4 h-48">
          {serieMensal.map((d, i) => (
            <div key={d.mes} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center gap-1 h-40">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.propostas / maxPropostas) * 100}%` }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: 'easeOut' }}
                  className="flex-1 max-w-[16px] rounded-t-sm bg-white/15"
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.assinadas / maxPropostas) * 100}%` }}
                  transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease: 'easeOut' }}
                  className="flex-1 max-w-[16px] rounded-t-sm bg-gradient-to-t from-[#7dd3a0] to-[#c1fbd4]"
                />
              </div>
              <span className="text-[10px] text-white/40">{d.mes}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  change,
  positive,
}: {
  icon: typeof Eye;
  label: string;
  value: string;
  change: string;
  positive?: boolean;
}) {
  const isPositive = positive ?? change.startsWith('+');
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
          <Icon className="h-4 w-4 text-white/60" strokeWidth={1.75} />
        </div>
        <span className={`text-[11px] font-medium ${isPositive ? 'text-[#c1fbd4]' : 'text-red-300'}`}>
          {change}
        </span>
      </div>
      <div className="text-2xl font-display text-white tracking-tight">{value}</div>
      <div className="text-xs text-white/40 mt-1">{label}</div>
    </motion.div>
  );
}
