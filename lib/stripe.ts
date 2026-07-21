import 'server-only';

import Stripe from 'stripe';

export const APP = process.env.APP_NAME || 'propostas-comerciais';

let _stripe: Stripe | null = null;
export function getStripe(): Stripe {
  if (_stripe) return _stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('STRIPE_SECRET_KEY ausente.');
  _stripe = new Stripe(key, { apiVersion: '2024-06-20' as Stripe.LatestApiVersion });
  return _stripe;
}

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || process.env.VITE_SITE_URL || 'https://propostas-comerciais-saas.vercel.app';
}
