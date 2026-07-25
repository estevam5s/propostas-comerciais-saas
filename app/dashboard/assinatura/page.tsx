'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, Sparkles, Clock, CreditCard, ShieldCheck, AlertTriangle } from 'lucide-react';
import { authFetch } from '@/lib/auth-context';

type Plan = {
  slug: string; name: string; description: string | null; billing_type: string;
  monthly_price: number; yearly_price: number; lifetime_price: number;
  highlight: boolean; features: string[]; limits: Record<string, unknown>; cta: string | null;
};
type Me = {
  entitlement: { planSlug: string; planName: string; status: string; inTrial: boolean; active: boolean; trialEndsAt: string | null };
  subscription: { plan_slug: string; status: string; cancel_at_period_end: boolean; current_period_end: string | null; pending_plan_slug: string | null } | null;
};

export default function AssinaturaPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [me, setMe] = useState<Me | null>(null);
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [p, m] = await Promise.all([
      fetch('/api/plans').then((r) => r.json()).catch(() => ({ plans: [] })),
      authFetch('/api/me').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);
    setPlans(p.plans || []);
    setMe(m);
  };
  useEffect(() => { load(); }, []);

  const checkout = async (slug: string, billingType: string) => {
    setBusy(slug); setMsg('');
    const res = await authFetch('/api/checkout', {
      method: 'POST',
      body: JSON.stringify({ plan_slug: slug, cycle: billingType === 'lifetime' ? 'lifetime' : cycle }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else { setMsg(data.message || data.error || 'Erro ao iniciar checkout.'); setBusy(null); }
  };

  const manage = async (action: string, extra: Record<string, unknown> = {}) => {
    setBusy(action); setMsg('');
    const res = await authFetch('/api/subscription', { method: 'POST', body: JSON.stringify({ action, ...extra }) });
    const data = await res.json();
    setMsg(data.message || data.error || '');
    setBusy(null);
    load();
  };

  const currentSlug = me?.entitlement.planSlug || 'inicial';
  const price = (p: Plan) => {
    if (p.billing_type === 'free') return { v: 'Grátis', s: '' };
    if (p.billing_type === 'lifetime') return { v: `R$ ${Number(p.lifetime_price).toLocaleString('pt-BR')}`, s: 'pagamento único' };
    const val = cycle === 'yearly' ? p.yearly_price : p.monthly_price;
    return { v: `R$ ${Number(val).toLocaleString('pt-BR')}`, s: cycle === 'yearly' ? '/ano' : '/mês' };
  };

  const sub = me?.subscription;
  const trialDays = me?.entitlement.trialEndsAt ? Math.max(0, Math.ceil((new Date(me.entitlement.trialEndsAt).getTime() - Date.now()) / 86400000)) : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold text-white mb-1">Assinatura</h1>
      <p className="text-sm text-white/45 mb-6">Gerencie seu plano, cobrança e limites de uso.</p>

      {/* Status atual */}
      {me && (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 mb-8 flex flex-wrap items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-[#a78bfa]/15 flex items-center justify-center"><CreditCard className="h-5 w-5 text-[#a78bfa]" /></div>
            <div>
              <p className="text-sm text-white font-medium">Plano {me.entitlement.planName}</p>
              <p className="text-xs text-white/45">
                {me.entitlement.inTrial ? <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> Trial · {trialDays} dias restantes</span>
                  : me.entitlement.active ? `Status: ${sub?.status || 'ativo'}` : 'Sem plano ativo — recursos de IA/CLI bloqueados'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {me.entitlement.active && currentSlug !== 'inicial' && !sub?.cancel_at_period_end && (
              <button onClick={() => manage('cancel', { reason: 'user_request' })} disabled={busy === 'cancel'}
                className="h-9 px-4 rounded-lg border border-white/12 text-sm text-white/70 hover:bg-white/5">
                {busy === 'cancel' ? '...' : 'Cancelar'}
              </button>
            )}
            {sub?.cancel_at_period_end && (
              <button onClick={() => manage('reactivate')} className="h-9 px-4 rounded-lg bg-[#a78bfa] text-white text-sm">Reativar</button>
            )}
          </div>
        </div>
      )}
      {msg && <div className="mb-6 rounded-lg border border-[#a78bfa]/25 bg-[#a78bfa]/10 px-4 py-3 text-xs text-[#c4b5fd]">{msg}</div>}

      {/* Toggle ciclo */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <button onClick={() => setCycle('monthly')} className={`text-sm px-4 py-1.5 rounded-full transition ${cycle === 'monthly' ? 'bg-white/10 text-white' : 'text-white/40'}`}>Mensal</button>
        <button onClick={() => setCycle('yearly')} className={`text-sm px-4 py-1.5 rounded-full transition flex items-center gap-1.5 ${cycle === 'yearly' ? 'bg-white/10 text-white' : 'text-white/40'}`}>
          Anual <span className="text-[10px] bg-[#a78bfa]/20 text-[#c4b5fd] px-1.5 py-0.5 rounded-full">−20%</span>
        </button>
      </div>

      {/* Planos */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {plans.map((p) => {
          const pr = price(p);
          const isCurrent = p.slug === currentSlug;
          return (
            <motion.div key={p.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl border p-5 flex flex-col ${p.highlight ? 'border-[#a78bfa]/40 bg-[#a78bfa]/[0.06]' : 'border-white/10 bg-white/[0.03]'}`}>
              {p.highlight && <div className="inline-flex self-start items-center gap-1 text-[10px] text-[#c4b5fd] bg-[#a78bfa]/15 px-2 py-0.5 rounded-full mb-2"><Sparkles className="h-3 w-3" /> Mais popular</div>}
              <h3 className="text-white font-semibold">{p.name}</h3>
              <div className="mt-2 mb-1"><span className="text-2xl font-bold text-white">{pr.v}</span> <span className="text-xs text-white/40">{pr.s}</span></div>
              <p className="text-[11px] text-white/40 mb-4 min-h-[32px]">{p.description}</p>
              <ul className="space-y-1.5 mb-5 flex-1">
                {(p.features || []).slice(0, 6).map((f, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[11px] text-white/60"><Check className="h-3 w-3 text-[#a78bfa] shrink-0 mt-0.5" /> {f}</li>
                ))}
              </ul>
              {isCurrent ? (
                <div className="h-9 rounded-lg bg-white/5 border border-white/10 text-xs text-white/50 flex items-center justify-center">Plano atual</div>
              ) : p.billing_type === 'free' ? (
                <div className="h-9 rounded-lg bg-white/5 text-xs text-white/40 flex items-center justify-center">Grátis</div>
              ) : (
                <button onClick={() => checkout(p.slug, p.billing_type)} disabled={busy === p.slug}
                  className={`h-9 rounded-lg text-sm font-medium flex items-center justify-center gap-2 ${p.highlight ? 'bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white' : 'bg-white/10 text-white hover:bg-white/15'}`}>
                  {busy === p.slug ? <Loader2 className="h-4 w-4 animate-spin" /> : (p.cta || 'Assinar')}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-white/35">
        <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" /> Reembolso em até 7 dias</span>
        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Cancele quando quiser</span>
        <span className="flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5" /> Sem plano após o trial: IA/CLI ficam bloqueadas</span>
      </div>
    </div>
  );
}
