import { NextResponse } from 'next/server';
import { getUserFromRequest, getSupabaseAdmin } from '@/lib/supabase/admin';
import { getEntitlement } from '@/lib/entitlements';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const ent = await getEntitlement(user.id);
  const admin = getSupabaseAdmin();
  const { data: sub } = await admin.from('subscriptions')
    .select('plan_slug,status,billing_cycle,current_period_end,trial_end,cancel_at_period_end,pending_plan_slug,pending_effective_at')
    .eq('user_id', user.id).maybeSingle();
  const { data: profile } = await admin.from('profiles').select('full_name,role,plan_slug,trial_ends_at').eq('id', user.id).single();

  return NextResponse.json({
    user: { id: user.id, email: user.email, name: profile?.full_name },
    entitlement: ent,
    subscription: sub,
    profile,
  });
}
