'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, DollarSign, Wand2, Sparkles, ArrowRight, Clock, Terminal } from 'lucide-react';
import { listProposals, formatBRL, STATUS_LABEL, type Proposal } from '@/lib/data';
import { authFetch, useAuth } from '@/lib/auth-context';

export default function DashboardHome() {
  const { user } = useAuth();
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [ent, setEnt] = useState<{ planName: string; inTrial: boolean; trialEndsAt: string | null; generationsUsed: number; active: boolean; limits: { geracoes_ia_mes: number } } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      listProposals(),
      authFetch('/api/me').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([props, me]) => {
      setProposals(props);
      if (me) setEnt(me.entitlement);
      setLoading(false);
    });
  }, []);

  const total = proposals.length;
  const accepted = proposals.filter((p) => p.status === 'accepted').length;
  const pipeline = proposals.reduce((s, p) => s + (p.value_cents || 0), 0);
  const conv = total ? Math.round((accepted / total) * 100) : 0;
  const trialDays = ent?.trialEndsAt ? Math.max(0, Math.ceil((new Date(ent.trialEndsAt).getTime() - Date.now()) / 86400000)) : 0;

  const kpiCards = [
    { label: 'Propostas', value: String(total), icon: FileText },
    { label: 'Aceitas', value: String(accepted), icon: CheckCircle2 },
    { label: 'Pipeline', value: formatBRL(pipeline), icon: DollarSign },
    { label: 'Conversão', value: `${conv}%`, icon: Sparkles },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold text-white mb-1">Olá, {user?.nome?.split(' ')[0] || 'bem-vindo'} 👋</h1>
      <p className="text-sm text-white/45 mb-6">Aqui está o resumo da sua operação comercial.</p>

      {/* Trial / plano banner */}
      {ent && (ent.inTrial || !ent.active) && (
        <div className="rounded-2xl border border-[#a78bfa]/25 bg-gradient-to-r from-[#a78bfa]/[0.08] to-transparent p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm">
            <Clock className="h-4 w-4 text-[#a78bfa]" />
            <span className="text-white/80">
              {ent.inTrial ? `Você está no trial gratuito — ${trialDays} ${trialDays === 1 ? 'dia restante' : 'dias restantes'}.`
                : 'Seu trial terminou. Assine para desbloquear a geração com IA e a CLI.'}
            </span>
          </div>
          <Link href="/dashboard/assinatura" className="text-xs font-medium text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            Ver planos <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpiCards.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <k.icon className="h-5 w-5 text-[#a78bfa] mb-3" />
            <div className="text-2xl font-bold text-white">{loading ? '—' : k.value}</div>
            <div className="text-xs text-white/40 mt-1">{k.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Ações rápidas */}
        <div className="lg:col-span-1 space-y-3">
          <Link href="/dashboard/gerar" className="block rounded-2xl border border-[#a78bfa]/30 bg-gradient-to-br from-[#a78bfa]/[0.1] to-transparent p-5 hover:from-[#a78bfa]/[0.15] transition">
            <Wand2 className="h-6 w-6 text-[#a78bfa] mb-3" />
            <p className="text-sm font-medium text-white">Gerar proposta com IA</p>
            <p className="text-xs text-white/45 mt-1">Do briefing ao documento em segundos.</p>
          </Link>
          <Link href="/dashboard/cli" className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.05] transition">
            <Terminal className="h-6 w-6 text-white/70 mb-3" />
            <p className="text-sm font-medium text-white">Conectar a CLI</p>
            <p className="text-xs text-white/45 mt-1">Gere propostas pelo terminal.</p>
          </Link>
        </div>

        {/* Propostas recentes */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-white">Propostas recentes</h2>
            <Link href="/dashboard/propostas" className="text-xs text-[#a78bfa] hover:underline">Ver todas</Link>
          </div>
          {loading ? <p className="text-sm text-white/30 py-8 text-center">Carregando...</p>
            : proposals.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-white/40 mb-3">Nenhuma proposta ainda.</p>
                <Link href="/dashboard/gerar" className="inline-flex items-center gap-1.5 text-xs text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg">
                  <Sparkles className="h-3.5 w-3.5" /> Gerar a primeira
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {proposals.slice(0, 6).map((p) => (
                  <Link key={p.id} href={`/dashboard/propostas/${p.id}`} className="flex items-center gap-3 py-2.5 hover:bg-white/[0.02] -mx-2 px-2 rounded-lg">
                    <FileText className="h-4 w-4 text-[#a78bfa] shrink-0" />
                    <span className="flex-1 text-sm text-white/80 truncate">{p.title}</span>
                    <span className="text-[11px] text-white/40">{STATUS_LABEL[p.status]}</span>
                  </Link>
                ))}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
