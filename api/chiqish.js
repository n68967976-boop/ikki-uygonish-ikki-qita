// GET /api/chiqish — saytdan chiqish (kirish cookie'sini o'chiradi).
import { cookie, SESSION } from '../lib/auth.js';

export function GET() {
  return new Response(null, { status: 302, headers: { location: '/kirish', 'set-cookie': cookie(SESSION, '', 0), 'cache-control': 'no-store' } });
}
