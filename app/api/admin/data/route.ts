import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/admin-guard';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TABLES: Record<string, { table: string; select: string; order: string }> = {
  logs: { table: 'audit_logs', select: 'id,actor_email,action,target,meta,ip,level,created_at', order: 'created_at' },
  feedback: { table: 'feedback', select: 'id,type,name,email,message,page,created_at', order: 'created_at' },
  visitors: { table: 'visitors', select: 'id,path,country,city,lat,lng,device,browser,os,referrer,created_at', order: 'created_at' },
  cancellations: { table: 'cancellation_feedback', select: '*', order: 'created_at' },
  generations: { table: 'ai_generations', select: 'id,owner_id,model,tokens_in,tokens_out,source,created_at', order: 'created_at' },
  proposals: { table: 'proposals', select: 'id,owner_id,title,client_name,status,value_cents,created_at', order: 'created_at' },
};

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type') || 'logs';
  const limit = Math.min(Number(searchParams.get('limit') || 200), 1000);
  const cfg = TABLES[type];
  if (!cfg) return NextResponse.json({ error: 'invalid_type' }, { status: 400 });

  const { data } = await getSupabaseAdmin().from(cfg.table).select(cfg.select).order(cfg.order, { ascending: false }).limit(limit);
  return NextResponse.json({ rows: data || [] });
}
