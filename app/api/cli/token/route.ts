import { NextResponse } from 'next/server';
import { getSupabaseAdmin, getUserFromRequest } from '@/lib/supabase/admin';
import { getEntitlement, auditLog } from '@/lib/entitlements';
import { generateCliToken } from '@/lib/cli-tokens';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Lista os tokens CLI do usuário (sem o valor cru).
export async function GET(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const admin = getSupabaseAdmin();
  const { data } = await admin.from('cli_tokens')
    .select('id,name,prefix,last_used_at,expires_at,revoked_at,created_at')
    .eq('owner_id', user.id).order('created_at', { ascending: false });
  return NextResponse.json({ tokens: data || [] });
}

// Cria um novo token CLI (respeita o limite do plano). Retorna o valor cru UMA vez.
export async function POST(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const ent = await getEntitlement(user.id);
  if (!ent.active) return NextResponse.json({ error: 'trial_expired', message: 'Assine um plano para usar a API/CLI.' }, { status: 402 });
  if (ent.limits.cli_tokens <= 0) return NextResponse.json({ error: 'cli_not_available', message: 'Seu plano não inclui acesso à API/CLI.' }, { status: 403 });

  const admin = getSupabaseAdmin();
  const { count } = await admin.from('cli_tokens').select('id', { count: 'exact', head: true })
    .eq('owner_id', user.id).is('revoked_at', null);
  if (!ent.isAdmin && (count || 0) >= ent.limits.cli_tokens) {
    return NextResponse.json({ error: 'token_limit', message: `Limite de ${ent.limits.cli_tokens} tokens de CLI atingido no seu plano.` }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const { raw, hash, prefix } = generateCliToken();
  const { data, error } = await admin.from('cli_tokens').insert({
    owner_id: user.id, name: body.name || 'CLI token', token_hash: hash, prefix,
  }).select('id,name,prefix,expires_at,created_at').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await auditLog({ actor_id: user.id, actor_email: user.email, action: 'cli.token.create', target: data.id });
  return NextResponse.json({ ok: true, token: raw, meta: data });
}

// Revoga um token CLI.
export async function DELETE(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id_required' }, { status: 400 });
  const admin = getSupabaseAdmin();
  await admin.from('cli_tokens').update({ revoked_at: new Date().toISOString() }).eq('id', id).eq('owner_id', user.id);
  await auditLog({ actor_id: user.id, actor_email: user.email, action: 'cli.token.revoke', target: id });
  return NextResponse.json({ ok: true });
}
