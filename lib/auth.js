// Kirish tizimi uchun umumiy yordamchilar: imzolangan token (HMAC-SHA256) va cookie.
// Middleware (Edge) va API funksiyalari (Node) ikkalasida ham ishlaydi: faqat Web Crypto ishlatiladi.

const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

export const SESSION = 'iu_sessiya';   // kirgandan keyingi cookie (30 kun)
export const PENDING = 'iu_kod';       // kod yuborilgandan keyingi cookie (10 daqiqa)
export const SESSION_DAYS = 30;

const secret = () => {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error('AUTH_SECRET sozlanmagan');
  return s;
};

const key = async () => crypto.subtle.importKey('raw', enc.encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);

export async function hmac(text) {
  return b64u(await crypto.subtle.sign('HMAC', await key(), enc.encode(text)));
}

// Bir xil uzunlikdagi satrlarni vaqtga bog'liq bo'lmagan usulda solishtirish
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function sign(payload) {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  return body + '.' + (await hmac(body));
}

export async function verify(token) {
  if (!token || typeof token !== 'string') return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  if (!same(sig, await hmac(body))) return null;
  try {
    const p = JSON.parse(new TextDecoder().decode(unb64u(body)));
    if (!p.x || Date.now() > p.x) return null;
    return p;
  } catch {
    return null;
  }
}

export function readCookie(header, name) {
  for (const part of (header || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}

export function cookie(name, value, maxAgeSec) {
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSec}`;
}

export const EMAIL_RE = /^[^\s@<>()"',;:]{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;
