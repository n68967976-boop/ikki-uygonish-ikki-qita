// POST /api/kod  {email}  — elektron pochtaga 6 xonali kirish kodini yuboradi.
import nodemailer from 'nodemailer';
import { sign, verify, hmac, readCookie, cookie, PENDING, EMAIL_RE } from '../lib/auth.js';

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });

export async function POST(request) {
  let email = '';
  try { email = String((await request.json()).email || '').trim().toLowerCase(); } catch { /* bo'sh */ }
  if (!EMAIL_RE.test(email)) return json({ xato: 'Elektron pochta manzilini toʻgʻri kiriting.' }, 400);

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return json({ xato: 'Kod yuborish hali sozlanmagan. Sayt egasiga murojaat qiling.' }, 503);

  // Bir brauzerdan daqiqasiga bittadan ortiq kod so'ralmasin
  const old = await verify(readCookie(request.headers.get('cookie'), PENDING));
  if (old && Date.now() - old.t < 60_000) return json({ xato: 'Kod hozirgina yuborildi. Bir daqiqadan soʻng qayta urinib koʻring.' }, 429);

  const n = crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000;
  const code = String(n).padStart(6, '0');

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  try {
    await transport.sendMail({
      from: `"Ikki uyğoniş — ikki qit'a" <${SMTP_USER}>`,
      to: email,
      subject: `Kirish kodi: ${code}`,
      text: `Assalomu alaykum!\n\n"Ikki uyğoniş — ikki qit'a" saytiga kirish kodingiz: ${code}\n\nKod 10 daqiqa amal qiladi. Agar siz soʻramagan boʻlsangiz, bu xatni eʼtiborsiz qoldiring.`,
      html: `<p>Assalomu alaykum!</p><p>"Ikki uyğoniş — ikki qit'a" saytiga kirish kodingiz:</p><p style="font:700 28px/1.2 monospace;letter-spacing:6px">${code}</p><p>Kod 10 daqiqa amal qiladi. Agar siz soʻramagan boʻlsangiz, bu xatni eʼtiborsiz qoldiring.</p>`,
    });
  } catch (e) {
    console.error('kod yuborilmadi:', e && e.message);
    return json({ xato: 'Xat yuborilmadi. Manzilni tekshirib, qayta urinib koʻring.' }, 502);
  }

  const now = Date.now();
  const token = await sign({ e: email, h: await hmac(`kod:${email}:${code}`), t: now, x: now + 10 * 60_000 });
  return json({ ok: true }, 200, { 'set-cookie': cookie(PENDING, token, 600) });
}
