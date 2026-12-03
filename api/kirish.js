// POST /api/kirish  {familiya, ism, parol}  — umumiy parolni tekshiradi va 30 kunlik kirish cookie'sini beradi.
import { sign, hmac, cookie, SESSION, SESSION_DAYS } from '../lib/auth.js';

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });

const clean = (s) => String(s || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);

export async function POST(request) {
  let b = {};
  try { b = await request.json(); } catch { /* bo'sh */ }
  const familiya = clean(b.familiya), ism = clean(b.ism), parol = String(b.parol || '').trim();
  if (familiya.length < 2 || ism.length < 2) return json({ xato: 'Familiya va ismingizni yozing.' }, 400);

  const real = process.env.SITE_PASSWORD;
  if (!real) return json({ xato: 'Kiriş hali sozlanmagan. Sayt egasiga murojaat qiling.' }, 503);

  // Parolni HMAC orqali solishtirish (uzunligi va vaqti oshkor bo'lmaydi)
  if ((await hmac('parol:' + parol)) !== (await hmac('parol:' + real))) {
    await new Promise((r) => setTimeout(r, 1200)); // taxmin qilishni sekinlashtiradi
    console.warn('notogri parol:', familiya, ism);
    return json({ xato: 'Parol notöğri.' }, 401);
  }

  console.log('kirdi:', familiya, ism);
  const session = await sign({ n: familiya + ' ' + ism, x: Date.now() + SESSION_DAYS * 86400_000 });
  return json({ ok: true }, 200, { 'set-cookie': cookie(SESSION, session, SESSION_DAYS * 86400) });
}
