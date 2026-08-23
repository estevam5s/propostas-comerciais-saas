'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sparkles, Clock } from 'lucide-react';
import { authFetch } from '@/lib/auth-context';

type Me = {
  entitlement: {
    planName: string; planSlug: string; inTrial: boolean; active: boolean;
    trialEndsAt: string | null; generationsUsed: number;
    limits: { geracoes_ia_mes: number };
  };
};

export function PlanUsageWidget() {
  const [me, setMe] = useState<Me | null>(null);

  useEffect(() => {
    authFetch('/api/me').then((r) => (r.ok ? r.json() : null)).then((d) => d && setMe(d)).catch(() => {});
  }, []);

  if (!me) {
    return <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 h-24 animate-pulse" />;
  }

  const e = me.entitlement;
  const limit = e.limits.geracoes_ia_mes || 1;
  const used = e.generationsUsed;
  const pct = Math.min(100, Math.round((used / limit) * 100));
  const trialDays = e.trialEndsAt ? Math.max(0, Math.ceil((new Date(e.trialEndsAt).getTime() - Date.now()) / 86400000)) : 0;

  return (
    <div className="rounded-xl border border-[#a78bfa]/20 bg-gradient-to-b from-[#a78bfa]/[0.08] to-transparent p-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="h-3.5 w-3.5 text-[#a78bfa]" />
        <span className="text-xs text-white font-medium">Plano {e.planName}</span>
      </div>
      {e.inTrial && (
        <div className="flex items-center gap-1.5 mb-2 text-[11px] text-[#c4b5fd]">
          <Clock className="h-3 w-3" /> Trial: {trialDays} {trialDays === 1 ? 'dia' : 'dias'} restantes
        </div>
      )}
      <p className="text-[11px] text-white/50 leading-relaxed mb-2">
        {used} de {limit} gerações usadas este mês.
      </p>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-3">
        <div className="h-full rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#a78bfa] transition-all" style={{ width: `${pct}%` }} />
      </div>
      {(!e.active || e.planSlug === 'inicial') && (
        <Link href="/dashboard/assinatura" className="block text-center text-[11px] font-medium text-white bg-white/10 hover:bg-white/15 rounded-lg py-1.5 transition-colors">
          {e.active ? 'Fazer upgrade' : 'Assinar um plano'}
        </Link>
      )}
    </div>
  );
}
