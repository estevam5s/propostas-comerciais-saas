import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/admin-guard';
import { auditLog } from '@/lib/entitlements';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Lista usuários com plano e consumo.
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const admin = getSupabaseAdmin();
  const { data: profiles } = await admin.from('profiles')
    .select('id,email,full_name,role,plan_slug,trial_ends_at,created_at').order('created_at', { ascending: false });
  const { data: subs } = await admin.from('subscriptions').select('user_id,plan_slug,status,current_period_end');

  const subByUser = new Map((subs || []).map((s) => [s.user_id, s]));
  const users = (profiles || []).map((p) => ({ ...p, subscription: subByUser.get(p.id) || null }));
  return NextResponse.json({ users });
}

// Exclui um usuário e libera o e-mail (cascade nas tabelas do domínio).
export async function DELETE(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id_required' }, { status: 400 });

  const admin = getSupabaseAdmin();
  const { error } = await admin.auth.admin.deleteUser(id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await auditLog({ actor_id: auth.userId, actor_email: auth.email, action: 'admin.user.delete', target: id, level: 'security' });
  return NextResponse.json({ ok: true });
}

// Atualiza plano/role de um usuário.
export async function PATCH(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json().catch(() => ({}));
  if (!body.id) return NextResponse.json({ error: 'id_required' }, { status: 400 });
  const patch: Record<string, unknown> = {};
  if (body.plan_slug) patch.plan_slug = body.plan_slug;
  if (body.role) patch.role = body.role;
  const admin = getSupabaseAdmin();
  await admin.from('profiles').update(patch).eq('id', body.id);
  await auditLog({ actor_id: auth.userId, actor_email: auth.email, action: 'admin.user.update', target: body.id, meta: patch });
  return NextResponse.json({ ok: true });
}
