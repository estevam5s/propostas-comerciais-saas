import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Lista pública dos planos (para pricing e página de assinatura).
export async function GET() {
  const { data } = await getSupabaseAdmin().from('plans')
    .select('slug,name,description,billing_type,monthly_price,yearly_price,lifetime_price,highlight,features,limits,cta,sort_order')
    .order('sort_order');
  return NextResponse.json({ plans: data || [] });
}
