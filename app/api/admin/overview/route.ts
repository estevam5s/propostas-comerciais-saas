import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/admin-guard';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MONTHLY: Record<string, number> = {}; // preenchido do banco

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const admin = getSupabaseAdmin();
  const [{ data: plans }, { data: subs }, { count: usersCount }, { count: proposalsCount }, { count: genCount }, { data: recentGen }, { count: visitorsCount }] = await Promise.all([
    admin.from('plans').select('slug,name,monthly_price,yearly_price'),
    admin.from('subscriptions').select('plan_slug,status,billing_cycle,created_at,canceled_at'),
    admin.from('profiles').select('id', { count: 'exact', head: true }),
    admin.from('proposals').select('id', { count: 'exact', head: true }),
    admin.from('ai_generations').select('id', { count: 'exact', head: true }),
    admin.from('ai_generations').select('created_at,tokens_in,tokens_out,source,model').order('created_at', { ascending: false }).limit(500),
    admin.from('visitors').select('id', { count: 'exact', head: true }),
  ]);

  for (const p of plans || []) MONTHLY[p.slug] = Number(p.monthly_price) || 0;

  // MRR: assinaturas ativas/trialing recorrentes (anual → /12)
  let mrr = 0;
  let activeCount = 0;
  let trialingCount = 0;
  let canceledCount = 0;
  const planDist: Record<string, number> = {};
  for (const s of subs || []) {
    if (s.status === 'active' || s.status === 'trialing') {
      const monthly = MONTHLY[s.plan_slug] || 0;
      mrr += s.billing_cycle === 'yearly' ? monthly : monthly; // preço mensal equivalente
      activeCount += s.status === 'active' ? 1 : 0;
      trialingCount += s.status === 'trialing' ? 1 : 0;
      planDist[s.plan_slug] = (planDist[s.plan_slug] || 0) + 1;
    }
    if (s.status === 'canceled') canceledCount += 1;
  }
  const paying = activeCount + trialingCount;
  const arr = mrr * 12;
  const arpu = paying > 0 ? mrr / paying : 0;
  const churn = paying + canceledCount > 0 ? (canceledCount / (paying + canceledCount)) * 100 : 0;
  const ltv = churn > 0 ? arpu / (churn / 100) : arpu * 24;

  // séries de tokens por dia (últimos 30)
  const byDay: Record<string, { gen: number; tokens: number }> = {};
  for (const g of recentGen || []) {
    const d = (g.created_at || '').slice(0, 10);
    if (!d) continue;
    byDay[d] = byDay[d] || { gen: 0, tokens: 0 };
    byDay[d].gen += 1;
    byDay[d].tokens += (g.tokens_in || 0) + (g.tokens_out || 0);
  }

  return NextResponse.json({
    metrics: {
      mrr: Math.round(mrr), arr: Math.round(arr), arpu: Math.round(arpu * 100) / 100,
      churn: Math.round(churn * 10) / 10, ltv: Math.round(ltv),
      paying, active: activeCount, trialing: trialingCount, canceled: canceledCount,
      users: usersCount || 0, proposals: proposalsCount || 0, generations: genCount || 0, visitors: visitorsCount || 0,
    },
    planDistribution: planDist,
    tokensByDay: Object.entries(byDay).sort().map(([date, v]) => ({ date, ...v })),
  });
}
