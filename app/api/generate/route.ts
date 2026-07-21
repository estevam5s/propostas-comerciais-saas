import { NextResponse } from 'next/server';
import { getSupabaseAdmin, getUserFromRequest } from '@/lib/supabase/admin';
import { getEntitlement, incrementUsage, auditLog } from '@/lib/entitlements';
import { gerarProposta, type Briefing } from '@/lib/nvidia';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const ent = await getEntitlement(user.id);

  // Gating: trial expirado sem plano → bloqueia geração de IA
  if (!ent.active) {
    return NextResponse.json(
      { error: 'trial_expired', message: 'Seu período de teste terminou. Assine um plano para continuar gerando propostas com IA.' },
      { status: 402 }
    );
  }
  // Cota mensal de gerações
  if (!ent.isAdmin && ent.generationsUsed >= ent.limits.geracoes_ia_mes) {
    return NextResponse.json(
      { error: 'quota_exceeded', message: `Você atingiu o limite de ${ent.limits.geracoes_ia_mes} gerações do seu plano neste mês.`, used: ent.generationsUsed, limit: ent.limits.geracoes_ia_mes },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => ({}));
  const briefing = (body.briefing || body) as Briefing;
  const proposalId = body.proposal_id as string | undefined;

  const modelo = ent.limits.modelo === 'avancado' ? 'avancado' : 'padrao';
  let result;
  try {
    result = await gerarProposta(briefing, modelo);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'generation_failed';
    return NextResponse.json({ error: 'generation_failed', message: msg }, { status: 502 });
  }

  const admin = getSupabaseAdmin();

  // registra a geração + consumo
  await admin.from('ai_generations').insert({
    owner_id: user.id, proposal_id: proposalId || null, model: result.model,
    tokens_in: result.tokensIn, tokens_out: result.tokensOut, source: 'web',
  });
  await incrementUsage(user.id, 'generations_used', 1);
  await auditLog({ actor_id: user.id, actor_email: user.email, action: 'ai.generate', target: proposalId, meta: { model: result.model, tokens: result.tokensIn + result.tokensOut } });

  // se veio proposal_id, grava o conteúdo na proposta
  if (proposalId) {
    await admin.from('proposals').update({
      title: result.proposta.titulo, content: result.proposta as unknown as Record<string, unknown>, updated_at: new Date().toISOString(),
    }).eq('id', proposalId).eq('owner_id', user.id);
  }

  return NextResponse.json({
    ok: true,
    proposta: result.proposta,
    model: result.model,
    usage: { used: ent.generationsUsed + 1, limit: ent.limits.geracoes_ia_mes },
  });
}
