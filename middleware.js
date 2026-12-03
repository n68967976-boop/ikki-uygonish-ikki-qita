// Saytning barcha sahifalari, matnlari va videolari faqat pochta kodi bilan kirganlarga ochiq.
// Ochiq qoladi: /kirish sahifasi, /api/* (kod yuborish va tekshirish), /img/* (jamoat mulki rasmlar).
import { verify, readCookie, SESSION } from './lib/auth.js';

export const config = {
  matcher: '/((?!api/|kirish|img/|favicon).*)',
};

export default async function middleware(request) {
  let ok = null;
  try { ok = await verify(readCookie(request.headers.get('cookie'), SESSION)); } catch { ok = null; }
  if (ok) return; // kirgan: davom etadi

  const wantsPage = (request.headers.get('accept') || '').includes('text/html');
  if (wantsPage) {
    return new Response(null, { status: 302, headers: { location: '/kirish', 'cache-control': 'no-store' } });
  }
  return new Response('Kirish talab qilinadi', {
    status: 401,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}
