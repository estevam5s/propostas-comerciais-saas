import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getStripe, APP } from '@/lib/stripe';
import { getSupabaseAdmin, getUserFromRequest } from '@/lib/supabase/admin';
import { auditLog } from '@/lib/entitlements';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const REFUND_WINDOW_DAYS = 7;

export async function POST(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const action = body.action as string;
  const admin = getSupabaseAdmin();
  const stripe = getStripe();

  const { data: sub } = await admin.from('subscriptions').select('*').eq('user_id', user.id).maybeSingle();
  if (!sub) return NextResponse.json({ error: 'no_subscription' }, { status: 404 });

  try {
    if (action === 'cancel') {
      await admin.from('cancellation_feedback').insert({
        user_id: user.id, plan_slug: sub.plan_slug,
        reason: body.reason || null, comment: body.comment || null,
      });
      if (sub.stripe_subscription_id) {
        await stripe.subscriptions.update(sub.stripe_subscription_id, { cancel_at_period_end: true });
      }
      await admin.from('subscriptions').update({ cancel_at_period_end: true, canceled_at: new Date().toISOString() }).eq('user_id', user.id);
      await auditLog({ actor_id: user.id, actor_email: user.email, action: 'subscription.cancel', meta: { reason: body.reason } });
      return NextResponse.json({ ok: true, message: 'Assinatura será cancelada no fim do período pago.' });
    }

    if (action === 'reactivate') {
      if (sub.stripe_subscription_id) {
        await stripe.subscriptions.update(sub.stripe_subscription_id, { cancel_at_period_end: false });
      }
      await admin.from('subscriptions').update({ cancel_at_period_end: false, canceled_at: null }).eq('user_id', user.id);
      return NextResponse.json({ ok: true, message: 'Assinatura reativada.' });
    }

    if (action === 'refund') {
      // reembolso em até 7 dias da compra
      if (!sub.stripe_customer_id) return NextResponse.json({ error: 'no_customer' }, { status: 400 });
      const charges = await stripe.charges.list({ customer: sub.stripe_customer_id, limit: 1 });
      const charge = charges.data[0];
      if (!charge) return NextResponse.json({ error: 'no_charge' }, { status: 400 });
      const ageDays = (Date.now() - charge.created * 1000) / 86400000;
      if (ageDays > REFUND_WINDOW_DAYS) return NextResponse.json({ error: 'refund_window_expired', message: 'Janela de reembolso de 7 dias expirada.' }, { status: 400 });
      await stripe.refunds.create({ charge: charge.id });
      if (sub.stripe_subscription_id) await stripe.subscriptions.cancel(sub.stripe_subscription_id);
      await admin.from('subscriptions').update({ plan_slug: 'inicial', status: 'canceled', stripe_subscription_id: null }).eq('user_id', user.id);
      await auditLog({ actor_id: user.id, actor_email: user.email, action: 'subscription.refund', meta: { charge: charge.id } });
      return NextResponse.json({ ok: true, message: 'Reembolso processado.' });
    }

    if (action === 'change') {
      const targetSlug = body.plan_slug as string;
      const cycle = (body.cycle as string) || sub.billing_cycle || 'monthly';
      const { data: target } = await admin.from('plans').select('*').eq('slug', targetSlug).single();
      const { data: current } = await admin.from('plans').select('*').eq('slug', sub.plan_slug).single();
      if (!target || target.billing_type === 'free') return NextResponse.json({ error: 'invalid_target' }, { status: 400 });

      const newPrice = cycle === 'yearly' ? target.stripe_price_yearly : target.stripe_price_monthly;
      if (!newPrice) return NextResponse.json({ error: 'price_not_configured' }, { status: 400 });
      if (!sub.stripe_subscription_id) return NextResponse.json({ error: 'no_active_subscription', checkout: true }, { status: 409 });

      const stripeSub = await stripe.subscriptions.retrieve(sub.stripe_subscription_id);
      const itemId = stripeSub.items.data[0].id;
      const isUpgrade = Number(target.monthly_price) >= Number(current?.monthly_price || 0);

      if (isUpgrade) {
        await stripe.subscriptions.update(sub.stripe_subscription_id, {
          items: [{ id: itemId, price: newPrice }],
          proration_behavior: 'always_invoice',
          metadata: { user_id: user.id, plan_slug: targetSlug, cycle, app: APP },
        });
        await admin.from('subscriptions').update({
          plan_slug: targetSlug, billing_cycle: cycle,
          pending_plan_slug: null, pending_cycle: null, pending_effective_at: null,
        }).eq('user_id', user.id);
        return NextResponse.json({ ok: true, message: `Upgrade para ${target.name} aplicado imediatamente.` });
      }

      const periodEnd = (stripeSub as Stripe.Subscription & { current_period_end: number }).current_period_end;
      const curPrice = cycle === 'yearly' ? current.stripe_price_yearly : current.stripe_price_monthly;
      const schedule = await stripe.subscriptionSchedules.create({ from_subscription: sub.stripe_subscription_id });
      await stripe.subscriptionSchedules.update(schedule.id, {
        end_behavior: 'release',
        phases: [
          { items: [{ price: curPrice, quantity: 1 }], start_date: schedule.phases[0].start_date, end_date: periodEnd },
          { items: [{ price: newPrice, quantity: 1 }], metadata: { user_id: user.id, plan_slug: targetSlug, cycle, app: APP } },
        ],
      });
      await admin.from('subscriptions').update({
        pending_plan_slug: targetSlug, pending_cycle: cycle,
        pending_effective_at: new Date(periodEnd * 1000).toISOString(),
      }).eq('user_id', user.id);
      return NextResponse.json({ ok: true, message: `Downgrade para ${target.name} agendado para o próximo ciclo.` });
    }

    if (action === 'delete_account') {
      // exclui a conta e libera o e-mail (LGPD): apaga dados do usuário e o auth user
      await admin.from('cancellation_feedback').insert({
        user_id: user.id, plan_slug: sub.plan_slug,
        reason: body.reason || 'delete_account', comment: body.comment || null,
      });
      if (sub.stripe_subscription_id) {
        try { await stripe.subscriptions.cancel(sub.stripe_subscription_id); } catch { /* ok */ }
      }
      await auditLog({ actor_id: user.id, actor_email: user.email, action: 'account.delete', level: 'security' });
      // cascade: proposals/ai_generations/cli_tokens/usage têm FK on delete cascade
      await admin.auth.admin.deleteUser(user.id);
      return NextResponse.json({ ok: true, message: 'Conta excluída. O e-mail foi liberado para novo cadastro.' });
    }

    return NextResponse.json({ error: 'unknown_action' }, { status: 400 });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'stripe_error';
    return NextResponse.json({ error: 'stripe_error', message: msg }, { status: 500 });
  }
}
