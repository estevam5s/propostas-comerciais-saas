import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { getEntitlement, incrementUsage, auditLog } from '@/lib/entitlements';
import { gerarProposta, type Briefing } from '@/lib/nvidia';
import { hashCliToken } from '@/lib/cli-tokens';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/**
 * Geração via CLI/API. Autentica por token Bearer pcli_… (não JWT).
 * Aplica gating de plano + cota de requisições CLI do mês.
 */
export async function POST(req: Request) {
  const auth = req.headers.get('authorization') || '';
  const raw = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!raw.startsWith('pcli_')) return NextResponse.json({ error: 'invalid_token' }, { status: 401 });

  const admin = getSupabaseAdmin();
  const { data: tok } = await admin.from('cli_tokens')
    .select('id, owner_id, revoked_at, expires_at')
    .eq('token_hash', hashCliToken(raw)).maybeSingle();

  if (!tok || tok.revoked_at) return NextResponse.json({ error: 'invalid_token' }, { status: 401 });
  if (tok.expires_at && new Date(tok.expires_at).getTime() < Date.now()) {
    return NextResponse.json({ error: 'token_expired' }, { status: 401 });
  }

  const ent = await getEntitlement(tok.owner_id);
  if (!ent.active) return NextResponse.json({ error: 'trial_expired', message: 'Assinatura inativa — CLI bloqueada.' }, { status: 402 });
  if (!ent.isAdmin && ent.cliReqUsed >= ent.limits.cli_req_mes) {
    return NextResponse.json({ error: 'cli_quota_exceeded', message: `Limite de ${ent.limits.cli_req_mes} requisições CLI/mês atingido.` }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const briefing = (body.briefing || body) as Briefing;
  const modelo = ent.limits.modelo === 'avancado' ? 'avancado' : 'padrao';

  let result;
  try {
    result = await gerarProposta(briefing, modelo);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'generation_failed';
    return NextResponse.json({ error: 'generation_failed', message: msg }, { status: 502 });
  }

  await admin.from('cli_tokens').update({ last_used_at: new Date().toISOString() }).eq('id', tok.id);
  await admin.from('ai_generations').insert({
    owner_id: tok.owner_id, model: result.model, tokens_in: result.tokensIn, tokens_out: result.tokensOut, source: 'cli',
  });
  await incrementUsage(tok.owner_id, 'generations_used', 1);
  await incrementUsage(tok.owner_id, 'cli_req_used', 1);
  await auditLog({ actor_id: tok.owner_id, action: 'cli.generate', meta: { model: result.model } });

  return NextResponse.json({ ok: true, proposta: result.proposta, model: result.model });
}
