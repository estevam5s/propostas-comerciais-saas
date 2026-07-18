'use client';

import { motion } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Eye,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  PenTool,
  Send,
  FileX,
  MessageSquare,
} from 'lucide-react';
import {
  kpis,
  serieMensal,
  distribuicaoStatus,
  atividades,
  propostas,
  statusConfig,
  formatCurrency,
  type Atividade,
} from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const activityIcons: Record<Atividade['tipo'], typeof FileText> = {
  criada: FileText,
  enviada: Send,
  visualizada: Eye,
  assinada: PenTool,
  recusada: FileX,
  comentario: MessageSquare,
};

const activityColors: Record<Atividade['tipo'], string> = {
  criada: 'text-zinc-400 bg-zinc-500/10',
  enviada: 'text-blue-300 bg-blue-500/10',
  visualizada: 'text-amber-300 bg-amber-500/10',
  assinada: 'text-[#c1fbd4] bg-[#c1fbd4]/10',
  recusada: 'text-red-300 bg-red-500/10',
  comentario: 'text-purple-300 bg-purple-500/10',
};

export default function DashboardOverview() {
  const maxPropostas = Math.max(...serieMensal.map((d) => d.propostas));
  const maxValor = Math.max(...serieMensal.map((d) => d.valor));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white tracking-tight">
            Bom dia, Victor
          </h1>
          <p className="mt-1 text-sm text-white/50">
            Você tem 3 propostas aguardando resposta e 2 prontas para enviar.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full"
          >
            Últimos 30 dias
          </Button>
          <Button
            size="sm"
            className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Nova proposta
          </Button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          icon={FileText}
          label="Propostas enviadas"
          value={String(kpis.propostasEnviadas)}
          change="+12%"
          changeUp
          delay={0}
        />
        <KpiCard
          icon={CheckCircle2}
          label="Propostas assinadas"
          value={String(kpis.propostasAssinadas)}
          change="+8%"
          changeUp
          delay={0.05}
        />
        <KpiCard
          icon={DollarSign}
          label="Valor fechado"
          value={formatCurrency(kpis.valorFechado)}
          change="+24%"
          changeUp
          delay={0.1}
        />
        <KpiCard
          icon={TrendingUp}
          label="Taxa de conversão"
          value={`${kpis.taxaConversao}%`}
          change="-3%"
          changeUp={false}
          delay={0.15}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-medium">Propostas por mês</h3>
              <p className="text-xs text-white/40 mt-0.5">Criadas vs. assinadas</p>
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
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.05, ease: 'easeOut' }}
                    className="flex-1 max-w-[14px] rounded-t-sm bg-white/15"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.assinadas / maxPropostas) * 100}%` }}
                    transition={{ duration: 0.6, delay: 0.35 + i * 0.05, ease: 'easeOut' }}
                    className="flex-1 max-w-[14px] rounded-t-sm bg-gradient-to-t from-[#7dd3a0] to-[#c1fbd4]"
                  />
                </div>
                <span className="text-[10px] text-white/40">{d.mes}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Donut / status distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h3 className="text-white font-medium mb-1">Status das propostas</h3>
          <p className="text-xs text-white/40 mb-6">Distribuição atual</p>
          <div className="flex items-center justify-center mb-6">
            <DonutChart data={distribuicaoStatus} />
          </div>
          <div className="space-y-2.5">
            {distribuicaoStatus.map((d) => (
              <div key={d.status} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-white/60">
                  <span className="h-2 w-2 rounded-full" style={{ background: d.cor }} />
                  {d.status}
                </span>
                <span className="text-white font-medium">{d.valor}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom row: recent propostas + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent propostas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white font-medium">Propostas recentes</h3>
            <a href="/dashboard/propostas" className="text-xs text-[#c1fbd4] hover:underline">
              Ver todas
            </a>
          </div>
          <div className="space-y-1">
            {propostas.slice(0, 5).map((p) => {
              const cfg = statusConfig[p.status];
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <FileText className="h-4 w-4 text-white/40" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white truncate">{p.titulo}</div>
                    <div className="text-xs text-white/40">
                      {p.empresa} · {p.numero}
                    </div>
                  </div>
                  <div className="hidden sm:block text-sm text-white/70 shrink-0">
                    {formatCurrency(p.valor)}
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border ${cfg.bg} ${cfg.color} shrink-0`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                    {cfg.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Activity feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h3 className="text-white font-medium mb-5">Atividade recente</h3>
          <div className="space-y-4">
            {atividades.slice(0, 6).map((a) => {
              const Icon = activityIcons[a.tipo];
              return (
                <div key={a.id} className="flex items-start gap-3">
                  <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${activityColors[a.tipo]}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white/80 leading-relaxed">{a.descricao}</p>
                    <p className="text-[10px] text-white/30 mt-0.5">
                      {a.proposta} · {a.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  change,
  changeUp,
  delay,
}: {
  icon: typeof FileText;
  label: string;
  value: string;
  change: string;
  changeUp: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
          <Icon className="h-4 w-4 text-white/60" strokeWidth={1.75} />
        </div>
        <span
          className={`flex items-center gap-0.5 text-[11px] font-medium ${
            changeUp ? 'text-[#c1fbd4]' : 'text-red-300'
          }`}
        >
          {changeUp ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {change}
        </span>
      </div>
      <div className="text-2xl font-display text-white tracking-tight">{value}</div>
      <div className="text-xs text-white/40 mt-1">{label}</div>
    </motion.div>
  );
}

function DonutChart({
  data,
}: {
  data: { status: string; valor: number; cor: string }[];
}) {
  const total = data.reduce((s, d) => s + d.valor, 0);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="relative h-40 w-40">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="14" />
        {data.map((d) => {
          const fraction = d.valor / total;
          const dash = fraction * circumference;
          const gap = circumference - dash;
          const el = (
            <motion.circle
              key={d.status}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={d.cor}
              strokeWidth="14"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              strokeLinecap="round"
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-display text-white">{total}</span>
        <span className="text-[10px] text-white/40">Total</span>
      </div>
    </div>
  );
}
