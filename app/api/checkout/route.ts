import { NextResponse } from 'next/server';
import { getStripe, siteUrl, APP } from '@/lib/stripe';
import { getSupabaseAdmin, getUserFromRequest } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TRIAL_DAYS = Number(process.env.TRIAL_DAYS || 7);

export async function POST(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const plan_slug = body.plan_slug as string;
  const cycle = (body.cycle as string) || 'monthly';
  if (!plan_slug) return NextResponse.json({ error: 'plan_slug_required' }, { status: 400 });

  const admin = getSupabaseAdmin();
  const stripe = getStripe();

  const { data: plan } = await admin.from('plans').select('*').eq('slug', plan_slug).single();
  if (!plan || plan.billing_type === 'free') return NextResponse.json({ error: 'invalid_plan' }, { status: 400 });

  const isLifetime = plan.billing_type === 'lifetime';
  const priceId = isLifetime
    ? plan.stripe_price_lifetime
    : cycle === 'yearly' ? plan.stripe_price_yearly : plan.stripe_price_monthly;
  if (!priceId) return NextResponse.json({ error: 'price_not_configured' }, { status: 400 });

  // garante linha de subscription + customer
  let { data: sub } = await admin.from('subscriptions').select('stripe_customer_id').eq('user_id', user.id).maybeSingle();
  if (!sub) {
    await admin.from('subscriptions').insert({ user_id: user.id, plan_slug: 'inicial', status: 'none' });
    sub = { stripe_customer_id: null };
  }
  let customerId = sub?.stripe_customer_id;
  if (!customerId) {
    const customer = await stripe.customers.create({ email: user.email, metadata: { user_id: user.id, app: APP } });
    customerId = customer.id;
    await admin.from('subscriptions').update({ stripe_customer_id: customerId }).eq('user_id', user.id);
  }

  const base = siteUrl();
  const meta = { user_id: user.id, plan_slug, cycle: isLifetime ? 'lifetime' : cycle, app: APP };

  const session = await stripe.checkout.sessions.create({
    mode: isLifetime ? 'payment' : 'subscription',
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    allow_promotion_codes: true,
    locale: 'pt-BR',
    metadata: meta,
    success_url: `${base}/dashboard/assinatura?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}/precos?status=cancelled`,
    ...(isLifetime
      ? { payment_intent_data: { metadata: meta } }
      : { subscription_data: { trial_period_days: TRIAL_DAYS, metadata: meta } }),
  });

  return NextResponse.json({ url: session.url, id: session.id });
}
