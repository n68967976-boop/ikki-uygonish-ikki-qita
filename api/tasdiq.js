// POST /api/tasdiq  {kod}  — pochtaga kelgan kodni tekshiradi va 30 kunlik kirish cookie'sini beradi.
import { sign, verify, hmac, readCookie, cookie, PENDING, SESSION, SESSION_DAYS } from '../lib/auth.js';

const json = (data, status = 200, headers) => {
  const h = new Headers({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  for (const c of headers || []) h.append('set-cookie', c);
  return new Response(JSON.stringify(data), { status, headers: h });
};

export async function POST(request) {
  let code = '';
  try { code = String((await request.json()).kod || '').replace(/\D/g, ''); } catch { /* bo'sh */ }
  const p = await verify(readCookie(request.headers.get('cookie'), PENDING));
  if (!p) return json({ xato: 'Kodning muddati tugagan. Yangi kod soʻrang.' }, 400);
  if (code.length !== 6 || (await hmac(`kod:${p.e}:${code}`)) !== p.h) {
    // Kichik kechikish: kodni ketma-ket taxmin qilishni sekinlashtiradi
    await new Promise((r) => setTimeout(r, 800));
    return json({ xato: 'Kod notoʻgʻri. Pochtadagi xatni tekshiring.' }, 400);
  }
  const session = await sign({ e: p.e, x: Date.now() + SESSION_DAYS * 86400_000 });
  console.log('kirdi:', p.e);
  return json({ ok: true }, 200, [cookie(SESSION, session, SESSION_DAYS * 86400), cookie(PENDING, '', 0)]);
}
