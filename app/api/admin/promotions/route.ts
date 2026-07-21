import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/admin-guard';
import { auditLog } from '@/lib/entitlements';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { data } = await getSupabaseAdmin().from('promotions').select('*').order('created_at', { ascending: false });
  return NextResponse.json({ promotions: data || [] });
}

// Cria um cupom no Stripe + promotion code e registra localmente.
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const body = await req.json().catch(() => ({}));
  const code = String(body.code || '').toUpperCase().trim();
  if (!code) return NextResponse.json({ error: 'code_required' }, { status: 400 });
  const type = body.discount_type === 'amount' ? 'amount' : 'percent';
  const value = Number(body.discount_value || 0);
  if (value <= 0) return NextResponse.json({ error: 'value_required' }, { status: 400 });

  const stripe = getStripe();
  const coupon = await stripe.coupons.create(
    type === 'percent'
      ? { percent_off: value, duration: 'once', name: code }
      : { amount_off: Math.round(value * 100), currency: 'brl', duration: 'once', name: code }
  );
  await stripe.promotionCodes.create({ coupon: coupon.id, code });

  const { data, error } = await getSupabaseAdmin().from('promotions').insert({
    code, description: body.description || null, discount_type: type, discount_value: value,
    stripe_coupon_id: coupon.id, active: true,
    expires_at: body.expires_at || null,
  }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await auditLog({ actor_id: auth.userId, actor_email: auth.email, action: 'admin.promo.create', target: code });
  return NextResponse.json({ ok: true, promotion: data });
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id_required' }, { status: 400 });
  await getSupabaseAdmin().from('promotions').update({ active: false }).eq('id', id);
  return NextResponse.json({ ok: true });
}
