import 'server-only';

import { getSupabaseAdmin } from './supabase/admin';

export type PlanLimits = {
  usuarios: number;
  geracoes_ia_mes: number;
  projetos: number; // -1 = ilimitado
  cli_req_mes: number;
  cli_tokens: number;
  modelo: 'padrao' | 'avancado';
  white_label: boolean;
};

export type Entitlement = {
  userId: string;
  planSlug: string;
  planName: string;
  status: string; // active | trialing | canceled | past_due | none
  limits: PlanLimits;
  trialEndsAt: string | null;
  inTrial: boolean;
  active: boolean; // pode usar recursos pagos (IA/CLI)?
  isAdmin: boolean;
  generationsUsed: number;
  cliReqUsed: number;
  period: string; // YYYY-MM
};

export function currentPeriod(): string {
  const d = new Date();
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

/**
 * Calcula o direito de uso (entitlement) do usuário: plano vigente, se está em
 * trial, se pode gerar via IA/CLI, e o consumo do período corrente.
 */
export async function getEntitlement(userId: string): Promise<Entitlement> {
  const admin = getSupabaseAdmin();
  const period = currentPeriod();

  const [{ data: profile }, { data: sub }, { data: usage }] = await Promise.all([
    admin.from('profiles').select('role, plan_slug, trial_ends_at').eq('id', userId).single(),
    admin.from('subscriptions').select('plan_slug, status, trial_end, cancel_at_period_end, current_period_end').eq('user_id', userId).maybeSingle(),
    admin.from('usage_counters').select('generations_used, cli_req_used').eq('owner_id', userId).eq('period', period).maybeSingle(),
  ]);

  const isAdmin = profile?.role === 'admin';
  const subStatus = sub?.status || 'none';
  // plano efetivo: assinatura ativa manda; senão o profile (trial/inicial)
  const effectiveSlug =
    subStatus === 'active' || subStatus === 'trialing'
      ? sub!.plan_slug
      : profile?.plan_slug || 'inicial';

  const { data: plan } = await admin.from('plans').select('name, limits').eq('slug', effectiveSlug).single();

  const limits: PlanLimits = (plan?.limits as PlanLimits) || {
    usuarios: 1, geracoes_ia_mes: 5, projetos: 2, cli_req_mes: 0, cli_tokens: 0, modelo: 'padrao', white_label: false,
  };

  const trialEndsAt = profile?.trial_ends_at || null;
  const inTrial = !!trialEndsAt && new Date(trialEndsAt).getTime() > Date.now();

  // active = tem plano pago ativo/trialing, OU está no trial de 7 dias, OU é admin
  const paidActive = subStatus === 'active' || subStatus === 'trialing';
  const active = isAdmin || paidActive || inTrial;

  return {
    userId,
    planSlug: effectiveSlug,
    planName: plan?.name || 'Inicial',
    status: subStatus,
    limits,
    trialEndsAt,
    inTrial,
    active,
    isAdmin,
    generationsUsed: usage?.generations_used || 0,
    cliReqUsed: usage?.cli_req_used || 0,
    period,
  };
}

/** Incrementa o contador de uso do período (geração de IA ou requisição CLI). */
export async function incrementUsage(userId: string, field: 'generations_used' | 'cli_req_used', by = 1) {
  const admin = getSupabaseAdmin();
  const period = currentPeriod();
  const { data: existing } = await admin
    .from('usage_counters')
    .select('generations_used, cli_req_used')
    .eq('owner_id', userId).eq('period', period).maybeSingle();

  if (!existing) {
    await admin.from('usage_counters').insert({
      owner_id: userId, period,
      generations_used: field === 'generations_used' ? by : 0,
      cli_req_used: field === 'cli_req_used' ? by : 0,
    });
  } else {
    await admin.from('usage_counters').update({
      [field]: (existing[field] || 0) + by, updated_at: new Date().toISOString(),
    }).eq('owner_id', userId).eq('period', period);
  }
}

/** Registra um evento de auditoria. */
export async function auditLog(entry: {
  actor_id?: string | null; actor_email?: string | null; action: string;
  target?: string; meta?: Record<string, unknown>; ip?: string; level?: 'info' | 'warn' | 'error' | 'security';
}) {
  try {
    await getSupabaseAdmin().from('audit_logs').insert({
      actor_id: entry.actor_id || null, actor_email: entry.actor_email || null,
      action: entry.action, target: entry.target || null, meta: entry.meta || {},
      ip: entry.ip || null, level: entry.level || 'info',
    });
  } catch { /* auditoria nunca deve quebrar o fluxo */ }
}
