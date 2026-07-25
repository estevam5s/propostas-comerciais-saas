'use client';

import { motion } from 'framer-motion';
import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { Check, Clock, AlertCircle, Server, Database, Globe } from 'lucide-react';

const services = [
  { name: 'API', status: 'operacional', uptime: '99.98%', icon: Server },
  { name: 'Dashboard', status: 'operacional', uptime: '99.99%', icon: Database },
  { name: 'Geração por IA', status: 'operacional', uptime: '99.95%', icon: Globe },
  { name: 'Webhooks', status: 'operacional', uptime: '99.97%', icon: Server },
  { name: 'Assinatura digital', status: 'operacional', uptime: '100%', icon: Database },
  { name: 'Notificações', status: 'degradado', uptime: '99.82%', icon: Globe },
];

const incidents = [
  { date: '15 jul 2026', title: 'Latência elevada em notificações', status: 'resolvido', desc: 'Identificamos latência no serviço de notificações. Resolvido em 42 minutos.' },
  { date: '02 jul 2026', title: 'Manutenção programada', status: 'resolvido', desc: 'Janela de manutenção de 15 minutos para atualização de infraestrutura.' },
  { date: '20 jun 2026', title: 'Indisponibilidade momentânea da API', status: 'resolvido', desc: 'Resolvido em 8 minutos. Causa: deploy com configuração incorreta.' },
];

const statusConfig = {
  operacional: { label: 'Operacional', color: 'text-[#c1fbd4]', dot: 'bg-[#c1fbd4]', bg: 'bg-[#c1fbd4]/10 border-[#c1fbd4]/20' },
  degradado: { label: 'Degradado', color: 'text-amber-300', dot: 'bg-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  resolvido: { label: 'Resolvido', color: 'text-[#c1fbd4]', dot: 'bg-[#c1fbd4]', bg: 'bg-[#c1fbd4]/10 border-[#c1fbd4]/20' },
};

export default function StatusPage() {
  return (
    <MarketingShell>
      <PageHero
        badge="Status"
        title="Status do"
        highlight="sistema"
        subtitle="Acompanhe a disponibilidade de cada serviço da Propostas.ai em tempo real."
      />
      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#c1fbd4]/20 bg-gradient-to-b from-[#c1fbd4]/[0.06] to-transparent p-6 text-center mb-10">
            <div className="h-12 w-12 rounded-full bg-[#c1fbd4] flex items-center justify-center mx-auto mb-3">
              <Check className="h-6 w-6 text-black" strokeWidth={2.5} />
            </div>
            <h2 className="text-white font-medium text-lg">Todos os sistemas operacionais</h2>
            <p className="text-sm text-white/50 mt-1">Última verificação: há menos de 1 minuto</p>
          </div>

          <div className="space-y-3">
            {services.map((s, i) => {
              const cfg = statusConfig[s.status as keyof typeof statusConfig];
              return (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
                      <s.icon className="h-4 w-4 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="text-sm text-white font-medium">{s.name}</div>
                      <div className="text-xs text-white/40">Uptime: {s.uptime}</div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border ${cfg.bg} ${cfg.color}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot} animate-pulse`} />
                    {cfg.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl text-white mb-10">Histórico de incidentes</h2>
          <div className="space-y-4">
            {incidents.map((inc, i) => {
              const cfg = statusConfig[inc.status as keyof typeof statusConfig];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-white/40">{inc.date}</span>
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] border ${cfg.bg} ${cfg.color}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                      {cfg.label}
                    </span>
                  </div>
                  <h3 className="text-white font-medium text-sm mb-1">{inc.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{inc.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
