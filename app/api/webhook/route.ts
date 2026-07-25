import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function freePlanSlug() {
  const { data } = await getSupabaseAdmin().from('plans').select('slug').eq('billing_type', 'free').order('sort_order').limit(1).maybeSingle();
  return data?.slug || 'inicial';
}

async function planFromPrice(priceId?: string) {
  if (!priceId) return null;
  const { data } = await getSupabaseAdmin().from('plans').select('slug,billing_type')
    .or(`stripe_price_monthly.eq.${priceId},stripe_price_yearly.eq.${priceId},stripe_price_lifetime.eq.${priceId}`)
    .limit(1).maybeSingle();
  return data || null;
}

function cycleFromPrice(plan: { billing_type?: string } | null, sub: Stripe.Subscription) {
  if (plan?.billing_type === 'lifetime') return 'lifetime';
  const interval = sub.items?.data?.[0]?.price?.recurring?.interval;
  return interval === 'year' ? 'yearly' : 'monthly';
}

async function syncSubscription(stripeSub: Stripe.Subscription) {
  const admin = getSupabaseAdmin();
  const customerId = stripeSub.customer as string;
  const priceId = stripeSub.items?.data?.[0]?.price?.id;
  const plan = await planFromPrice(priceId);
  const userId = stripeSub.metadata?.user_id;
  const s = stripeSub as Stripe.Subscription & { current_period_start: number; current_period_end: number };

  const patch: Record<string, unknown> = {
    status: stripeSub.status,
    billing_cycle: cycleFromPrice(plan, stripeSub),
    stripe_subscription_id: stripeSub.id,
    stripe_customer_id: customerId,
    current_period_start: s.current_period_start ? new Date(s.current_period_start * 1000).toISOString() : null,
    current_period_end: s.current_period_end ? new Date(s.current_period_end * 1000).toISOString() : null,
    trial_end: stripeSub.trial_end ? new Date(stripeSub.trial_end * 1000).toISOString() : null,
    cancel_at_period_end: !!stripeSub.cancel_at_period_end,
  };
  if (plan) patch.plan_slug = plan.slug;

  if (userId) {
    await admin.from('subscriptions').update(patch).eq('user_id', userId);
    if (plan) await admin.from('profiles').update({ plan_slug: plan.slug }).eq('id', userId);
  } else if (customerId) {
    await admin.from('subscriptions').update(patch).eq('stripe_customer_id', customerId);
  } else {
    await admin.from('subscriptions').update(patch).eq('stripe_subscription_id', stripeSub.id);
  }
}

export async function POST(req: Request) {
  const stripe = getStripe();
  const admin = getSupabaseAdmin();
  const sig = req.headers.get('stripe-signature') || '';
  const buf = Buffer.from(await req.arrayBuffer());

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'sig error';
    return new NextResponse(`Webhook signature error: ${msg}`, { status: 400 });
  }

  // idempotência
  const { error: dupErr } = await admin.from('payment_events')
    .insert({ stripe_event_id: event.id, type: event.type, payload: event.data.object as unknown as Record<string, unknown> });
  if (dupErr && (dupErr as { code?: string }).code === '23505') {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const cs = event.data.object as Stripe.Checkout.Session;
        if (cs.mode === 'payment' && cs.metadata?.user_id) {
          await admin.from('subscriptions').update({
            plan_slug: cs.metadata.plan_slug || 'vitalicio', status: 'active', billing_cycle: 'lifetime',
            stripe_customer_id: cs.customer as string, current_period_end: null, cancel_at_period_end: false,
          }).eq('user_id', cs.metadata.user_id);
          await admin.from('profiles').update({ plan_slug: cs.metadata.plan_slug || 'vitalicio' }).eq('id', cs.metadata.user_id);
        }
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        await syncSubscription(event.data.object as Stripe.Subscription);
        break;
      case 'customer.subscription.deleted': {
        const s = event.data.object as Stripe.Subscription;
        const free = await freePlanSlug();
        await admin.from('subscriptions').update({
          plan_slug: free, status: 'canceled', billing_cycle: 'free',
          stripe_subscription_id: null, cancel_at_period_end: false,
          pending_plan_slug: null, pending_cycle: null, pending_effective_at: null,
        }).eq('stripe_customer_id', s.customer as string);
        break;
      }
      case 'invoice.payment_failed': {
        const inv = event.data.object as Stripe.Invoice;
        if (inv.customer) await admin.from('subscriptions').update({ status: 'past_due' }).eq('stripe_customer_id', inv.customer as string);
        break;
      }
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'handler error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}
