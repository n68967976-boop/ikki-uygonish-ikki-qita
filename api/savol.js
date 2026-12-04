// POST /api/savol  {savol, til}  — "Savol bering" bölimi: sayt materiallari asosida Claude javobi.
// Faqat saytga kirgan foydalanuvçi uçun (iu_sessiya cookie). Kalit: Vercel'dagi ANTHROPIC_API_KEY.
import { readFileSync } from 'node:fs';
import Anthropic from '@anthropic-ai/sdk';
import { verify, readCookie, SESSION } from '../lib/auth.js';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const file = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

// Sayt materiallarini bir marta yig'ib, matn qilib saqlaymiz (funksiya issiq turganda qayta ishlatiladi).
let MATERIALS = null;
function materials() {
  if (MATERIALS) return MATERIALS;
  const w = {};
  new Function('window', file('content.js'))(w);
  const S = w.SAYT;
  const bob1 = JSON.parse(file('data/bob1.json'));
  const html = file('index.html');
  const strip = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
  const maqola = strip((html.match(/<section class="band" id="maqola">([\s\S]*?)<\/section>/) || ['', ''])[1]);
  const blocks = (arr) => arr.map((x) => x.jadval ? x.jadval.map((r) => r.join(' | ')).join('\n') : x.h ? '### ' + x.h : x.li !== undefined ? '- ' + x.li : (x.b ? x.b + ' ' : '') + (x.p || '')).join('\n');

  const parts = [];
  parts.push(`<dissertatsiya>\nMavzu: ${S.mavzu} ${S.mavzuIzoh}\nMuallif: ${S.muallif}, ${S.muassasa}\nIxtisoslik: ${S.ixtisoslik}\n` +
    S.tadqiqot.map((t) => `${t.k}: ${t.t}`).join('\n') + '\n</dissertatsiya>');
  parts.push('<reja_va_bekatlar>\n' + S.boblar.map((b, i) =>
    `${b.bob} BOB. ${b.nom}\nBob xulosasi: ${b.xulosa}\n` +
    S.bekatlar.filter((s) => s.raqam.startsWith(String(i + 1) + '.')).map((s) =>
      `[${s.raqam}] ${s.nom}\nAsosiy ğoya: ${s.g}\nFranklin: ${s.f}\nFitrat: ${s.z}\nQiyosiy xulosa: ${s.q}` +
      (s.qoralama ? '\nTezislar:\n' + s.qoralama.tezislar.map((t) => '- ' + t).join('\n') : '')).join('\n\n')).join('\n\n') +
    `\n\nUmumiy xulosa: ${S.umumiyXulosa}\n</reja_va_bekatlar>`);
  parts.push('<goyalar_xaritasi>\n' + S.axes.map((a) => `${a.n}. Franklin: ${a.f} Fitrat: ${a.z} Farq sababi: ${a.s}`).join('\n') + '\n</goyalar_xaritasi>');
  parts.push('<adabiyot_va_siyosat>\n' + S.siyosat.map((p) => `${p.m}: Franklin — ${p.f}; Fitrat — ${p.z}. ${p.t}`).join('\n') + '\n</adabiyot_va_siyosat>');
  parts.push('<vaqt_chizigi>\n' + S.ev.map((e) => `${e[0]} — ${e[1] === 'F' ? 'Franklin' : 'Fitrat'}: ${e[2]}`).join('\n') + '\n</vaqt_chizigi>');
  parts.push('<asarlar>\nFranklin: ' + S.wf.map((x) => `${x[0]} (${x[1]})`).join('; ') + '\nFitrat: ' + S.wz.map((x) => `${x[0]} (${x[1]})`).join('; ') + '\n</asarlar>');
  parts.push('<qoshimcha_malumotlar>\n' + S.savolJavob.map((x) => x.t).join('\n') + '\n</qoshimcha_malumotlar>');
  parts.push('<maqola>\n' + maqola + '\n</maqola>');
  parts.push(`<I_bob_qoralamasi manba="${bob1.manba}">\n` +
    ['1.1', '1.2', '1.3'].map((k) => `## ${k}-paragraf\n` + blocks(bob1[k])).join('\n\n') +
    '\n\n## I bob xulosalari\n' + blocks(bob1.xulosa) + '\n\n## I bob adabiyotlari\n' + blocks(bob1.adabiyot) + '\n</I_bob_qoralamasi>');
  parts.push('<asosiy_adabiyotlar>\n' + S.refs.map((r) => '- ' + r).join('\n') + '\n</asosiy_adabiyotlar>');
  MATERIALS = parts.join('\n\n');
  return MATERIALS;
}

const SYSTEM = `Sen "Ikki uyğoniş — ikki qit'a" ilmiy saytining maslahatçisisan. Sayt Ilyasova Nadira Dosmurat qizining 10.00.06 (qiyosiy adabiyotşunoslik va tarjimaşunoslik) ixtisosligi böyiça dissertatsiyasiga bağişlangan: B.Franklin va A.Fitrat ijodida ma'rifatparvarlik va milliy uyğoniş ğoyalarining badiiy talqini.

Foydalanuvçilar: öqituvçilar, talabalar, tadqiqotçilar. Ular sayt materiallari böyiça savol beradi.

Javob qoidalari:
- Faqat quyidagi sayt materiallariga tayan. Materiallarda yöq faktni (sana, nom, iqtibos, sahifa) özingdan qöşma. Agar savolga materiallarda javob bölmasa, buni oçiq ayt va qaysi bölim yoki bekat eng yaqin ekanini körsat.
- Har bir muhim fikrdan keyin manbani qavs içida körsat: bekat raqami (masalan, [1.2]), "I bob qoralamasi, 1.3", "maqola" yoki asar va yil. Qoralamadagi muallif va asarlarga havola bölsa, ularni ham nomla.
- Javob ilmiy, aniq va ixçam bölsin: 2–5 qisqa xatboşi. Savol oddiy bölsa, qisqa javob ber.
- Franklin va Fitrat örtasida bevosita ta'sir bölmagani, tadqiqot tipologik qiyosga (V.M. Jirmunskiy, H. Remak) asoslanganini yodda tut.
- Javob tili foydalanuvçi tanlagan tilda böladi (pastda aytilgan). Özbekça javobni saytdagi yangi lotin yozuvida yoz: ö, ğ, ş, ç (oʻ, gʻ, sh, ch örniga). Ruscha va inglizça javobda Fitrat asarlari nomini asl özbekça nomi va qavs içida tarjimasi bilan ber.
- Formatlaş: oddiy matn, xatboşilar orasida böş qator. Markdown sarlavha, jadval va yulduzça ishlatma.
- Sen bu yerda faqat sayt mavzusi böyiça yordam berasan. Mavzudan taşqari söröv bölsa, xuşmuomalalik bilan rad et.

Sayt materiallari:
`;

const TIL = { uz: "Javobni özbek tilida (yangi lotin yozuvi: ö, ğ, ş, ç) yoz.", ru: 'Отвечай на русском языке.', en: 'Answer in English.' };

export async function POST(request) {
  let user = null;
  try { user = await verify(readCookie(request.headers.get('cookie'), SESSION)); } catch { user = null; }
  if (!user) return json({ xato: 'Kiriş talab qilinadi.' }, 401);

  if (!process.env.ANTHROPIC_API_KEY) return json({ xato: 'ai-sozlanmagan' }, 503);

  let b = {};
  try { b = await request.json(); } catch { /* böş */ }
  const savol = String(b.savol || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 600);
  const til = TIL[b.til] ? b.til : 'uz';
  if (savol.length < 3) return json({ xato: 'savol-qisqa' }, 400);

  const client = new Anthropic();
  try {
    const res = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium' },
      // Materiallar har safar bir xil: kesh bilan keyingi savollar arzon va tez.
      system: [{ type: 'text', text: SYSTEM + materials(), cache_control: { type: 'ephemeral', ttl: '1h' } }],
      messages: [
        { role: 'user', content: savol },
        { role: 'system', content: TIL[til] },
      ],
    });
    if (res.stop_reason === 'refusal') return json({ xato: 'rad' }, 422);
    const javob = res.content.filter((c) => c.type === 'text').map((c) => c.text).join('\n').trim();
    console.log('savol:', user.n, '|', savol.slice(0, 120), '| tokens in/cache/out:', res.usage.input_tokens, res.usage.cache_read_input_tokens, res.usage.output_tokens);
    return json({ javob });
  } catch (e) {
    console.error('savol xato:', e?.status, e?.message);
    return json({ xato: 'ai-xato' }, 502);
  }
}
