import { NextResponse } from 'next/server';
import { createHash, randomBytes } from 'node:crypto';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/admin-guard';
import { auditLog } from '@/lib/entitlements';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { data } = await getSupabaseAdmin().from('admin_api_keys')
    .select('id,name,prefix,scopes,last_used_at,revoked_at,created_at').order('created_at', { ascending: false });
  return NextResponse.json({ keys: data || [] });
}

// Gera uma chave de API admin (retorna o valor cru uma única vez).
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json().catch(() => ({}));

  const raw = 'sk_admin_' + randomBytes(24).toString('base64url');
  const hash = createHash('sha256').update(raw).digest('hex');
  const prefix = raw.slice(0, 16);
  const scopes: string[] = Array.isArray(body.scopes) && body.scopes.length ? body.scopes : ['read'];

  const { data, error } = await getSupabaseAdmin().from('admin_api_keys').insert({
    name: body.name || 'Admin key', key_hash: hash, prefix, scopes, created_by: auth.userId,
  }).select('id,name,prefix,scopes,created_at').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await auditLog({ actor_id: auth.userId, actor_email: auth.email, action: 'admin.apikey.create', target: data.id, level: 'security' });
  return NextResponse.json({ ok: true, key: raw, meta: data });
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id_required' }, { status: 400 });
  await getSupabaseAdmin().from('admin_api_keys').update({ revoked_at: new Date().toISOString() }).eq('id', id);
  return NextResponse.json({ ok: true });
}
