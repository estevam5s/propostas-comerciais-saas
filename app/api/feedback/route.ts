import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body.message) return NextResponse.json({ error: 'message_required' }, { status: 400 });
  await getSupabaseAdmin().from('feedback').insert({
    type: body.type || 'sugestao', name: body.name || null, email: body.email || null,
    message: String(body.message).slice(0, 4000), page: body.page || null,
  });
  return NextResponse.json({ ok: true });
}
