import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Registra visitante (para o globo/analytics do admin). Geolocaliza pelo IP.
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || null;
    const ua = req.headers.get('user-agent') || '';

    let geo: { country?: string; city?: string; lat?: number; lng?: number } = {};
    if (ip && !/^(127\.|10\.|192\.168\.|::1)/.test(ip)) {
      try {
        const r = await fetch(`https://ipapi.co/${ip}/json/`, { signal: AbortSignal.timeout(3000) });
        if (r.ok) {
          const g = await r.json();
          geo = { country: g.country_name, city: g.city, lat: g.latitude, lng: g.longitude };
        }
      } catch { /* geo é best-effort */ }
    }

    const device = /mobile/i.test(ua) ? 'mobile' : /tablet/i.test(ua) ? 'tablet' : 'desktop';
    const browser = /edg/i.test(ua) ? 'Edge' : /chrome/i.test(ua) ? 'Chrome' : /firefox/i.test(ua) ? 'Firefox' : /safari/i.test(ua) ? 'Safari' : 'Outro';
    const os = /windows/i.test(ua) ? 'Windows' : /mac/i.test(ua) ? 'macOS' : /android/i.test(ua) ? 'Android' : /iphone|ipad/i.test(ua) ? 'iOS' : /linux/i.test(ua) ? 'Linux' : 'Outro';

    await getSupabaseAdmin().from('visitors').insert({
      path: body.path || '/', country: geo.country || null, city: geo.city || null,
      lat: geo.lat ?? null, lng: geo.lng ?? null, device, browser, os,
      referrer: body.referrer || null, ip,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
