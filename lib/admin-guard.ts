import 'server-only';

import { createHash } from 'node:crypto';
import { getSupabaseAdmin, getUserFromRequest } from './supabase/admin';

export type AdminAuth =
  | { ok: true; via: 'session' | 'apikey'; userId: string | null; email: string | null }
  | { ok: false; status: number; error: string };

/**
 * Autoriza acesso admin por DUAS vias:
 *  - Sessão: JWT de um usuário com profiles.role = 'admin'.
 *  - API key: header x-api-key com uma chave válida em admin_api_keys.
 */
export async function requireAdmin(req: Request): Promise<AdminAuth> {
  const admin = getSupabaseAdmin();

  // via API key
  const apiKey = req.headers.get('x-api-key');
  if (apiKey) {
    const hash = createHash('sha256').update(apiKey).digest('hex');
    const { data: k } = await admin.from('admin_api_keys').select('id,revoked_at').eq('key_hash', hash).maybeSingle();
    if (!k || k.revoked_at) return { ok: false, status: 401, error: 'invalid_api_key' };
    await admin.from('admin_api_keys').update({ last_used_at: new Date().toISOString() }).eq('id', k.id);
    return { ok: true, via: 'apikey', userId: null, email: null };
  }

  // via sessão
  const user = await getUserFromRequest(req);
  if (!user) return { ok: false, status: 401, error: 'unauthorized' };
  const { data: profile } = await admin.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'admin') return { ok: false, status: 403, error: 'forbidden' };
  return { ok: true, via: 'session', userId: user.id, email: user.email || null };
}
