import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/admin-guard';
import { auditLog } from '@/lib/entitlements';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EXPORTABLE = ['plans', 'promotions', 'templates', 'profiles', 'subscriptions', 'proposals'];

// Exporta um snapshot JSON das tabelas de configuração/dados.
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const admin = getSupabaseAdmin();
  const dump: Record<string, unknown[]> = {};
  for (const t of EXPORTABLE) {
    const { data } = await admin.from(t).select('*').limit(5000);
    dump[t] = data || [];
  }
  await auditLog({ actor_id: auth.userId, actor_email: auth.email, action: 'admin.backup.export' });
  return new NextResponse(JSON.stringify({ exported_at: new Date().toISOString(), tables: dump }, null, 2), {
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="propostas-backup-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}

// Importa (upsert) tabelas de configuração a partir de um snapshot.
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json().catch(() => ({}));
  const tables = body.tables as Record<string, unknown[]> | undefined;
  if (!tables) return NextResponse.json({ error: 'tables_required' }, { status: 400 });

  const admin = getSupabaseAdmin();
  const restored: Record<string, number> = {};
  // por segurança, só restaura config (não sobrescreve usuários/assinaturas)
  for (const t of ['plans', 'promotions', 'templates']) {
    const rows = tables[t];
    if (Array.isArray(rows) && rows.length) {
      const { error } = await admin.from(t).upsert(rows as never[]);
      if (!error) restored[t] = rows.length;
    }
  }
  await auditLog({ actor_id: auth.userId, actor_email: auth.email, action: 'admin.backup.import', meta: restored, level: 'security' });
  return NextResponse.json({ ok: true, restored });
}
