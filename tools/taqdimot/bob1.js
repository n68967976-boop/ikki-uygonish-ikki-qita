// I bob xulosasi: PowerPoint taqdimoti (pptxgenjs, tuzilmali deck)
const pptxgen = require('pptxgenjs');
const path = require('path');
const { applyTheme } = require('C:/Users/user/AppData/Local/Claude-Data/claude_pzs8sxrjxfjjc/local-agent-mode-sessions/skills-plugin/b738fe40-55f1-44d0-bc7a-d81389706713/20ecf264-8b3d-4311-81b5-c24ef0e1361c/skills/pptx/scripts/apply_theme.js');

const SITE = 'C:/Users/user/Desktop/10.00.06 sayt uchun';
const OUT = process.argv[2] || path.join(SITE, 'taqdimot', 'I-bob-xulosa.pptx');
const IMG = (f) => path.join(SITE, 'img', f);
const DIM = {"buxoro-kalon.jpg":[905,843],"phila-prospect.jpg":[1500,1103],"phila-library.jpg":[1500,1222],"buxoro-kosh.jpg":[1500,1252],"franklin.jpg":[812,1000],"buxoro-koshin.jpg":[1280,1146],"phila-high-street.jpg":[1500,1227],"qiyomat-1935.jpg":[1280,1011],"buxoro-labihovuz.jpg":[1500,1295],"fitrat-portret.jpg":[440,550],"buxoro-hovli.jpg":[1500,1277]};

const THEME = {
  name: 'Ikki uyğoniş',
  headFontFace: 'Cambria',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '131A2B', lt1: 'FFFFFF', dk2: '0F1830', lt2: 'F3F5F9',
    accent1: 'B2381F', accent2: '1B4F9C', accent3: 'E2B75C', accent4: '0D827C', accent5: '55607A', accent6: '8A6418',
    hlink: '1B4F9C', folHlink: '55607A',
  },
};

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pres.author = 'Ilyasova Nadira Dosmurat qizi';
pres.title = 'I bob: Maʼrifatparvarlik va milliy uyğonişning adabiy-nazariy asoslari';
pres.subject = 'Franklin va Fitrat: qiyosiy-tipologik tadqiqot';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const W = 13.333, H = 7.5, M = 0.6;

// ---------- layouts ----------
const footer = (dark) => ([
  { text: { text: "Ikki uyğoniş — ikki qit'a · I bob", options: { x: M, y: H - 0.5, w: 7, h: 0.3, fontSize: 10, color: dark ? C.background2 : C.accent5, margin: 0 } } },
]);
pres.defineSlideMaster({
  title: 'TITLE_DARK',
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 7.0, y: 2.05, w: 5.8, h: 2.3, fontFace: THEME.headFontFace, fontSize: 36, bold: true, color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 7.0, y: 4.45, w: 5.8, h: 1.2, fontSize: 15, color: C.background2, valign: 'top', margin: 0 }, text: '' } },
  ],
});
pres.defineSlideMaster({
  title: 'CONTENT',
  background: { color: C.background1 },
  margin: [0.6, 0.6, 0.7, 0.6],
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.45, w: W - 2 * M, h: 0.85, fontFace: THEME.headFontFace, fontSize: 32, bold: true, color: C.text1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
    ...footer(false),
  ],
  slideNumber: { x: W - M - 0.6, y: H - 0.5, w: 0.6, h: 0.3, fontSize: 10, color: C.accent5, align: 'right', margin: 0 },
});
pres.defineSlideMaster({
  title: 'CLOSING_DARK',
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.55, w: W - 2 * M, h: 0.85, fontFace: THEME.headFontFace, fontSize: 32, bold: true, color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
    ...footer(true),
  ],
  slideNumber: { x: W - M - 0.6, y: H - 0.5, w: 0.6, h: 0.3, fontSize: 10, color: C.background2, align: 'right', margin: 0 },
});

// ---------- helpers ----------
const img = (s, f, x, y, w, h, name) => {
  const [iw, ih] = DIM[f];
  s.addImage({ path: IMG(f), x, y, w, h, sizing: { type: 'cover', w, h }, altText: name, objectName: 'photo ' + f });
};
// gold seam between the two worlds: the deck's motif
const seam = (s, x, y, h) => s.addShape(pres.shapes.RECTANGLE, { x: x - 0.025, y, w: 0.05, h, fill: { color: C.accent3 }, line: { type: 'none' }, objectName: 'seam' });
const kicker = (s, t, x, y, w, color) => s.addText(t.toUpperCase(), { x, y, w, h: 0.3, fontSize: 11, bold: true, charSpacing: 2, color: color || C.accent6, margin: 0, isTextBox: true, objectName: 'kicker' });
const tag = (s, who, x, y) => kicker(s, who, x, y, 3, who === 'Franklin' ? C.accent1 : C.accent2);
const para = (s, t, o) => s.addText(t, { fontSize: 15, color: C.text1, margin: 0, valign: 'top', isTextBox: true, paraSpaceAfter: 6, ...o });
const card = (s, x, y, w, h, color, name) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color, transparency: 88 }, line: { type: 'none' }, objectName: name || 'card' });
const bullets = (s, items, o) => s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: i < items.length - 1 } })), { fontSize: 14, color: C.text1, margin: 0, valign: 'top', paraSpaceAfter: 6, isTextBox: true, ...o });

// paragraph opener: two pictures with seam on the left, F / Z / qiyos on the right
function opener(num, title, idea, fImg, fCap, zImg, zCap, fText, zText, qText, notes) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: num + '-paragraf' });
  s.addText([{ text: num + '  ', options: { color: C.accent3 } }, { text: title }], { placeholder: 'title' });
  const py = 1.45, ph = 4.95, pw = 2.45;
  img(s, fImg, M, py, pw, ph, fCap); img(s, zImg, M + pw, py, pw, ph, zCap); seam(s, M + pw, py, ph);
  s.addText(fCap, { x: M, y: py + ph + 0.08, w: pw - 0.1, h: 0.45, fontSize: 10, color: C.accent5, margin: 0, isTextBox: true, valign: 'top' });
  s.addText(zCap, { x: M + pw + 0.1, y: py + ph + 0.08, w: pw - 0.1, h: 0.45, fontSize: 10, color: C.accent5, margin: 0, isTextBox: true, valign: 'top' });
  const x = M + 2 * pw + 0.45, w = W - M - x;
  s.addText(idea, { x, y: py, w, h: 0.75, fontFace: THEME.headFontFace, italic: true, fontSize: 19, color: C.accent6, margin: 0, isTextBox: true, valign: 'top' });
  const cy = py + 0.9, ch = 2.1, cw = (w - 0.3) / 2;
  card(s, x, cy, cw, ch, C.accent1, 'Franklin card'); card(s, x + cw + 0.3, cy, cw, ch, C.accent2, 'Fitrat card');
  tag(s, 'Franklin', x + 0.2, cy + 0.15); tag(s, 'Fitrat', x + cw + 0.5, cy + 0.15);
  para(s, fText, { x: x + 0.2, y: cy + 0.5, w: cw - 0.4, h: ch - 0.6, fontSize: 14 });
  para(s, zText, { x: x + cw + 0.5, y: cy + 0.5, w: cw - 0.4, h: ch - 0.6, fontSize: 14 });
  const qy = cy + ch + 0.35;
  kicker(s, 'Qiyosiy xulosa', x, qy);
  para(s, qText, { x, y: qy + 0.38, w, h: 1.4, fontSize: 17 });
  s.addNotes(notes);
  return s;
}

// =============== 1. Titul ===============
pres.addSection({ title: 'Kiriş' });
{
  const s = pres.addSlide({ masterName: 'TITLE_DARK', sectionTitle: 'Kiriş' });
  img(s, 'phila-prospect.jpg', 0, 0, 3.2, H, 'Filadelfiya manzarasi, 1768'); img(s, 'buxoro-kalon.jpg', 3.2, 0, 3.2, H, 'Buxoro, Minorai Kalon, 1911'); seam(s, 3.2, 0, H);
  s.addText('Filadelfiya · 1768', { x: 0.3, y: 0.3, w: 1.75, h: 0.36, fontSize: 11, bold: true, color: C.background1, fill: { color: C.text2, transparency: 25 }, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  s.addText('Buxoro · 1911', { x: 3.5, y: 0.3, w: 1.4, h: 0.36, fontSize: 11, bold: true, color: C.background1, fill: { color: C.text2, transparency: 25 }, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  kicker(s, 'Dissertatsiya · I bob xulosasi', 7.0, 1.5, 5.8, C.accent3);
  s.addText('Maʼrifatparvarlik va milliy uyğonişning adabiy-nazariy asoslari', { placeholder: 'title' });
  s.addText([
    { text: 'Amerika va özbek adabiyotida maʼrifatparvarlik va milliy uyğoniş ğoyalarining badiiy talqini (B.Franklin va A.Fitrat asarlari misolida)', options: { breakLine: true } },
  ], { placeholder: 'body' });
  s.addText([
    { text: 'Ilyasova Nadira Dosmurat qizi', options: { bold: true, breakLine: true } },
    { text: 'Özbekiston davlat jahon tillari universiteti', options: { breakLine: true } },
    { text: '10.00.06 – Qiyosiy adabiyotşunoslik va tarjimaşunoslik' },
  ], { x: 7.0, y: 5.75, w: 5.8, h: 0.95, fontSize: 13, color: C.background2, margin: 0, isTextBox: true, valign: 'top' });
  s.addNotes('Taqdimot dissertatsiyaning I bobi qoralamasi asosida tayyorlangan. Qoralama ilmiy rahbar tekshiruvida.');
}

// =============== 2. Tadqiqot ===============
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: 'Kiriş' });
  s.addText('Tadqiqotning asosiy yönalişi', { placeholder: 'title' });
  const items = [
    ['Dolzarblik', 'Qatağon qurbonlari merosini örganiş davlat vazifasi (PQ-270, 2024). Fitrat tavalludining 140 yilligi ijodini jahon adabiyoti kontekstida körişni talab qiladi.', C.accent1],
    ['Ilmiy yangilik', 'Franklin va Fitrat ilk bor alohida juftlik sifatida tipologik qiyoslanadi: "erkin şaxs" va "komil inson", janrlar tipologiyasi, siyosiy publitsistika yaxlit tizimda.', C.accent2],
    ['Maqsad', 'Ikki adib asarlarida maʼrifatparvarlik va milliy uyğoniş ğoyalarining badiiy talqinini qiyosiy-tipologik yösinda oçiş, öxşaşlik va farqlarning sabablarini aniqlaş.', C.accent4],
    ['Metod', 'Qiyosiy-tipologik, tarixiy-qiyosiy, germenevtik va biografik tahlil. Tayanç: V.Jirmunskiyning tipologik öxşaşlik nazariyasi, H.Remakning fanlararo qiyos tamoyili.', C.accent6],
  ];
  const cw = (W - 2 * M - 0.4) / 2, ch = 2.3;
  items.forEach(([k, t, col], i) => {
    const x = M + (i % 2) * (cw + 0.4), y = 1.5 + Math.floor(i / 2) * (ch + 0.35);
    card(s, x, y, cw, ch, col, k);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.32, w: 0.42, h: 0.42, fill: { color: col }, line: { type: 'none' }, objectName: k + ' dot' });
    s.addText(String(i + 1), { x: x + 0.3, y: y + 0.32, w: 0.42, h: 0.42, fontSize: 14, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    s.addText(k, { x: x + 0.9, y: y + 0.3, w: cw - 1.2, h: 0.45, fontFace: THEME.headFontFace, fontSize: 20, bold: true, color: col, margin: 0, isTextBox: true, valign: 'middle' });
    para(s, t, { x: x + 0.3, y: y + 0.95, w: cw - 0.6, h: ch - 1.1, fontSize: 16 });
  });
  s.addNotes('Dolzarblik, ilmiy yangilik, maqsad va metod: saytning "Tadqiqot" boʻlimidagi matnlar asosida.');
}

// =============== 3. Bob tuzilishi ===============
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: 'Kiriş' });
  s.addText('I bob tuzilişi: uç paragraf', { placeholder: 'title' });
  const P = [
    ['1.1', 'Amerika va Turkistonda maʼrifatparvarlik harakatining şakllanişi va ijtimoiy-tarixiy omillari', "Ma'rifat harakati imperiya çekkasida, öz ovozini izlayotgan jamiyatda tuğiladi."],
    ['1.2', 'Ğarb maʼrifatparvarligidagi "erkin şaxs" va Şarq falsafasidagi "komil inson" ğoyalarining adabiy sintezi', 'Ikki madaniyat insonning kamoloti haqida ikki tilda gapiradi.'],
    ['1.3', 'B. Franklin va A. Fitrat ijodida janrlar tipologiyasi hamda poetik tafakkur', 'Ğoyani yetkaziş usuli tanlangan janrning özida.'],
  ];
  const cw = (W - 2 * M - 0.8) / 3;
  P.forEach(([n, t, g], i) => {
    const x = M + i * (cw + 0.4), y = 1.55;
    s.addText(n, { x, y, w: cw, h: 1.0, fontFace: THEME.headFontFace, fontSize: 54, bold: true, color: C.accent3, margin: 0, isTextBox: true, valign: 'top' });
    s.addText(t, { x, y: y + 1.15, w: cw, h: 1.75, fontSize: 16, bold: true, color: C.text1, margin: 0, isTextBox: true, valign: 'top' });
    s.addText(g, { x, y: y + 3.0, w: cw, h: 1.0, fontFace: THEME.headFontFace, italic: true, fontSize: 15, color: C.accent6, margin: 0, isTextBox: true, valign: 'top' });
  });
  s.addText('Nazariy asos: bevosita aloqasiz, lekin öxşaş tarixiy bosqiçda paydo bölgan öxşaş adabiy hodisalar (V.M. Jirmunskiy). Fitrat Yevropa tilini bilmagan, zamonaviylikni turk tili orqali tanigan (A. Xolid).',
    { x: M, y: 5.75, w: W - 2 * M, h: 0.85, fontSize: 14, color: C.accent5, margin: 0, isTextBox: true, valign: 'top' });
  s.addNotes('Bob uch paragrafdan iborat. Franklin va Fitrat orasida bevosita taʼsir yoʻq, shuning uchun tipologik qiyos metodi tanlangan.');
}

// =============== 1.1 ===============
pres.addSection({ title: '1.1-paragraf' });
opener('1.1', 'Maʼrifat harakati imperiya çekkasida tuğiladi', 'Ikkala harakatning tayançi bir: maktab, kitob va matbuot.',
  'phila-library.jpg', 'Filadelfiya kutubxonasi, W.Birch, 1800', 'buxoro-kosh.jpg', 'Buxoro, Köş madrasa, 1911',
  'XVIII asr Britaniya mustamlakalari: matbaa, gazeta, obuna kutubxonasi (1731), Amerika falsafiy jamiyati (1743).',
  'XIX asr oxiri – XX asr boşi Turkiston: yangi usul maktablari, matbuot, Istanbul tahsili (Fitrat, 1909–1913).',
  'Farq tarixiy vaqtda: Amerika maʼrifati Yevropa bilan zamondoş, jadidçilik esa unga bir yarim asr keyin öz yölini topadi.',
  'Metod: Jirmunskiyning tarixiy-tipologik oʻxshashliklar taʼlimoti. Franklin va Fitrat orasida bevosita aloqa yoʻq.');
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: '1.1-paragraf' });
  s.addText('Harakatni tuğdirgan omillar', { placeholder: 'title' });
  const cw = (W - 2 * M - 0.5) / 2, y = 1.5, h = 4.6;
  [[M, 'Amerika', '4', C.accent1, ['Puritan-protestant merosi', 'Yevropa, ayniqsa J. Lokk ğoyalari', 'Bosmaxona, gazeta, kutubxona va ilmiy jamiyatlar', 'Britaniya bilan siyosiy ziddiyat']],
   [M + cw + 0.5, 'Turkiston', '5', C.accent2, ['Mustaqillikning boy berilişi (1853–1885)', 'Mustamlaka "maʼrifati"ga muqobil milliy dastur', 'Gasprali, Afğoniy va Usmonli islohotçiligi', 'Yangi usul maktablari va matbuot', 'Maʼrifiy dasturning siyosiy talabga ösişi']]]
    .forEach(([x, k, n, col, list]) => {
      card(s, x, y, cw, h, col, k);
      s.addText(n, { x: x + 0.35, y: y + 0.25, w: 1.2, h: 1.2, fontFace: THEME.headFontFace, fontSize: 66, bold: true, color: col, margin: 0, isTextBox: true, valign: 'top' });
      s.addText([{ text: 'omil', options: { breakLine: true, fontSize: 14, color: C.accent5 } }, { text: k, options: { fontSize: 24, bold: true, fontFace: THEME.headFontFace } }], { x: x + 1.55, y: y + 0.45, w: cw - 1.8, h: 0.9, color: C.text1, margin: 0, isTextBox: true, valign: 'top' });
      bullets(s, list, { x: x + 0.4, y: y + 1.65, w: cw - 0.8, h: h - 1.85, fontSize: 18, paraSpaceAfter: 10 });
    });
  s.addNotes('Amerikada toʻrt, Turkistonda besh ijtimoiy-tarixiy omil. Turkistonda harakat mustamlaka sharoitida va tashqi (turk) vositachilik orqali shakllangan.');
}
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: '1.1-paragraf' });
  s.addText('Öxşaşlik va tafovut', { placeholder: 'title' });
  const y = 1.5;
  s.addText('7', { x: M, y, w: 1.3, h: 1.3, fontFace: THEME.headFontFace, fontSize: 72, bold: true, color: C.accent4, margin: 0, isTextBox: true, valign: 'top' });
  s.addText('tipologik öxşaşlik', { x: M + 1.35, y: y + 0.35, w: 4, h: 0.6, fontSize: 20, bold: true, color: C.text1, margin: 0, isTextBox: true });
  bullets(s, ['Mustamlaka şaroiti', 'Şahar ahli tayançi', 'Din va aql murosasi', 'Maʼrifiy infratuzilma', 'Maʼrifatdan mustaqillik talabiga ösiş', 'Publitsistik-didaktik janrlar', 'Adibning "vositaçi-tarjimon" roli'], { x: M, y: y + 1.45, w: 5.6, h: 3.8, fontSize: 17, paraSpaceAfter: 8 });
  const x2 = 6.9;
  s.addText('4', { x: x2, y, w: 1.3, h: 1.3, fontFace: THEME.headFontFace, fontSize: 72, bold: true, color: C.accent1, margin: 0, isTextBox: true, valign: 'top' });
  s.addText('tafovut', { x: x2 + 1.35, y: y + 0.35, w: 4, h: 0.6, fontSize: 20, bold: true, color: C.text1, margin: 0, isTextBox: true });
  const rows = [['Til', 'metropoliya tili içida', 'unga begona xalq'], ['Taqdir', 'ğalaba', 'qatağon'], ['Ideal', 'protestant individualizmi', '"komil inson" va "millat"'], ['Qabul', 'bevosita', 'ikki bosqiçli (turk tili orqali)']];
  const hdr = (t, col) => ({ text: t, options: { bold: true, color: col, fill: { color: C.background2 } } });
  s.addTable([[hdr('', C.text1), hdr('Amerika', C.accent1), hdr('Turkiston', C.accent2)], ...rows.map(r => [{ text: r[0], options: { bold: true } }, r[1], r[2]])],
    { x: x2, y: y + 1.45, w: W - M - x2, colW: [1.2, 2.25, W - M - x2 - 3.45], fontSize: 14, color: C.text1, border: { type: 'solid', pt: 0.75, color: 'DCE1EB' }, margin: 0.08, valign: 'middle', rowH: 0.55, objectName: 'tafovut table' });
  s.addText('"Munozara" Turkiston jadidçiligi uçun T. Peynning "Common Sense" pamfleti Amerika inqilobi uçun bajargan manifest vazifasini bajargan.',
    { x: x2, y: y + 4.45, w: W - M - x2, h: 0.75, fontSize: 13, italic: true, color: C.accent5, margin: 0, isTextBox: true, valign: 'top' });
  s.addNotes('Yetti tipologik oʻxshashlik va toʻrt tafovut. "Munozara" va "Common Sense" oʻxshashligi II bobda batafsil koʻriladi.');
}

// =============== 1.2 ===============
pres.addSection({ title: '1.2-paragraf' });
opener('1.2', '"Erkin şaxs" va "komil inson"', 'Ikki madaniyat insonning kamoloti haqida ikki tilda gapiradi.',
  'franklin.jpg', 'B. Franklin, J.S.Duplessis, taxm. 1785', 'buxoro-koshin.jpg', 'Eski Buxoro koşinlari, 1911',
  '"Avtobiografiya"dagi özini özi yaratgan inson: 13 fazilat jadvali, mehnat va tartib orqali axloqiy kamolot.',
  'Tasavvufiy "komil inson" anʼanasi "Rahbari najot" va "Oila"da ijtimoiy dasturga aylanadi: tarbiyalangan şaxs millat najotining şarti.',
  'Ikkala konsepsiyada ham kamolot jamiyatga xizmat bilan ölçanadi. Franklinda u individual va pragmatik, Fitratda maʼnaviy va jamoaviy.',
  'Amerika maʼrifatparvarligi dinga qarshi kurash yoʻlini tutmagan (H.F. Mey), shuning uchun Franklin modeli jadidlarnikiga Yevropa modelidan yaqinroq.');
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: '1.2-paragraf' });
  s.addText('Ikki kamolot modeli', { placeholder: 'title' });
  const hdr = (t, col) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: col }, fontSize: 15 } });
  const rows = [
    ['Manba', 'Protestant axloqi, Yevropa maʼrifati', 'Ibn Arabiy, Nasafiy, Navoiy; tasavvuf'],
    ['Kamolot yöli', '13 fazilat, kundalik öz-özini tekşiriş: maşq va odat', 'Tarbiya, ilm va millatga fidoyilik'],
    ['Din bilan munosabat', 'Dinni amaliy axloqqa aylantiradi: eng yaxşi ibodat insonlarga yaxşilik', 'Dalil islomning öz manbalaridan; Vatan sajdagoh darajasida ("Sayha")'],
    ['Yönaliş', '"Pastdan yuqoriga": odatdan jamiyatga', '"Yuqoridan pastga": ilohiy haqiqat va millatdan şaxsga'],
    ['Kamolot subyekti', 'Individ', 'Millat'],
    ['Asosiy asarlar', '"Avtobiografiya", "Kambağal Richard almanaxi"', '"Munozara", "Rahbari najot", "Oila", "Sayha"'],
  ];
  const tw = W - 2 * M;
  s.addTable([[hdr('', C.text2), hdr('Franklin: erkin şaxs', C.accent1), hdr('Fitrat: komil inson', C.accent2)], ...rows.map(r => [{ text: r[0], options: { bold: true, color: C.accent6 } }, r[1], r[2]])],
    { x: M, y: 1.5, w: tw, colW: [2.4, (tw - 2.4) / 2, (tw - 2.4) / 2], fontSize: 14, color: C.text1, border: { type: 'solid', pt: 0.75, color: 'DCE1EB' }, margin: 0.1, valign: 'middle', rowH: 0.62, objectName: 'models table' });
  s.addText('Jadidlar "komil inson"ni xonaqohdan maktab, matbaa va jamoat maydoniga olib çiqdi (E. Jabborov).', { x: M, y: 6.05, w: tw, h: 0.4, fontSize: 13, italic: true, color: C.accent5, margin: 0, isTextBox: true });
  s.addNotes('Jadval paragraf tezislari asosida: manba, kamolot yoʻli, din bilan munosabat, yoʻnalish va kamolot subyekti boʻyicha farq.');
}

// =============== 1.3 ===============
pres.addSection({ title: '1.3-paragraf' });
opener('1.3', 'Janrlar tipologiyasi va poetik tafakkur', 'Ğoyani yetkaziş usuli tanlangan janrning özida.',
  'phila-high-street.jpg', 'Filadelfiya, High Street, W.Birch, 1800', 'qiyomat-1935.jpg', '"Qiyomat", 1935-yilgi naşr',
  'Almanax, inşo, pamflet, maktub, avtobiografiya. Niqobli muallif: Silence Dogood (1722), Poor Richard (1732–1758).',
  'Munozara, sayohatnoma ("Hind sayyohi bayonoti"), şeʼriyat ("Sayha", 1911), drama, ilmiy asar ("Adabiyot qoidalari", 1926).',
  'Ikkalasida ham didaktik-publitsistik janrlar ustun, "begona köz" niqobi esa markaziy poetik vosita: öz jamiyatiga taşqaridan qaraş.',
  'Janrlar nomiga koʻra emas, vazifasiga koʻra guruhlanadi (D. Dyurishin metodologiyasi).');
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: '1.3-paragraf' });
  s.addText('Beşta umumiy tipologik guruh', { placeholder: 'title' });
  s.addText('Mezonlar: roviy maqomi · didaktik strategiya · estetik vazifalar ierarxiyasi (D. Dyurishin)', { x: M, y: 1.3, w: W - 2 * M, h: 0.4, fontSize: 14, color: C.accent5, margin: 0, isTextBox: true });
  const G = [
    ['Niqobli roviy', 'Silence Dogood, Poor Richard', '"Hind sayyohi bayonoti"'],
    ['Dialogik', '"Franklin va Podagra" (1780)', '"Munozara"'],
    ['Didaktik-axloqiy', '"Boylikka yöl", 13 fazilat', '"Rahbari najot", "Oila"'],
    ['Satirik-allegorik siyosiy', '"Prussiya qirolining farmoni"', '"Hind ixtilolçilari"'],
    ['Avtobiografik-metaadabiy', '"Avtobiografiya"', '"Adabiyot qoidalari"'],
  ];
  const gw = (W - 2 * M - 4 * 0.25) / 5, y = 1.95, h = 3.65;
  G.forEach(([k, f, z], i) => {
    const x = M + i * (gw + 0.25);
    card(s, x, y, gw, h, C.accent3, k);
    s.addText(String(i + 1), { x: x + 0.2, y: y + 0.18, w: 0.8, h: 0.75, fontFace: THEME.headFontFace, fontSize: 36, bold: true, color: C.accent6, margin: 0, isTextBox: true, valign: 'top' });
    s.addText(k, { x: x + 0.2, y: y + 0.95, w: gw - 0.4, h: 0.85, fontSize: 15, bold: true, color: C.text1, margin: 0, isTextBox: true, valign: 'top' });
    s.addText([{ text: 'Franklin', options: { bold: true, color: C.accent1, breakLine: true, fontSize: 11 } }, { text: f, options: { breakLine: true } }, { text: ' ', options: { breakLine: true, fontSize: 6 } }, { text: 'Fitrat', options: { bold: true, color: C.accent2, breakLine: true, fontSize: 11 } }, { text: z }],
      { x: x + 0.2, y: y + 1.85, w: gw - 0.4, h: h - 2.0, fontSize: 14, color: C.text1, margin: 0, isTextBox: true, valign: 'top' });
  });
  s.addText('Lirika faqat Fitratda yetakçi janr: "Sayha" (1911).', { x: M, y: 5.85, w: W - 2 * M, h: 0.45, fontSize: 15, bold: true, color: C.accent2, margin: 0, isTextBox: true });
  s.addNotes('Besh umumiy tipologik guruh. Misollar paragraf matni va saytdagi asarlar roʻyxatidan. Lirika faqat Fitratda yetakchi.');
}
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: '1.3-paragraf' });
  s.addText('Niqob va poetik tafakkur', { placeholder: 'title' });
  const hdr = (t, col) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: col }, fontSize: 15 } });
  const rows = [
    ['Niqob', '"Gorizontal" xalqona-hajviy niqob: Silence Dogood, Richard Saunders, Ota Avraam, Historicus', 'Senzuradan himoya qiluvçi "nufuzli begona": yevropalik, hind sayyoh'],
    ['Dialog', 'Öz-özini tanqid: "Franklin va Podagra" (1780)', 'Ikki dunyoqaraş töqnaşuvi: "Munozara", dalil islomning öz manbalaridan'],
    ['Hududiy köçiriş', '"Prussiya qirolining farmoni": satira, mistifikatsiya', '"Çin seviş", "Hind ixtilolçilari": fojiaviy-qahramonlik pafosi'],
    ['Poetik metafora', 'Kitob va "errata": hayot tuzatib qayta naşr etiladigan matn', 'Söz "Sayha": millatni uyğotuvçi hayqiriq; fors tilidan özbek tiliga ötiş'],
  ];
  const tw = W - 2 * M;
  s.addTable([[hdr('', C.text2), hdr('Franklin', C.accent1), hdr('Fitrat', C.accent2)], ...rows.map(r => [{ text: r[0], options: { bold: true, color: C.accent6 } }, r[1], r[2]])],
    { x: M, y: 1.5, w: tw, colW: [2.3, (tw - 2.3) / 2, (tw - 2.3) / 2], fontSize: 14, color: C.text1, border: { type: 'solid', pt: 0.75, color: 'DCE1EB' }, margin: 0.1, valign: 'middle', rowH: [0.5, 0.95, 0.95, 0.95, 0.95], objectName: 'mask table' });
  s.addText('"Kitob" va "hayqiriq": biri insonni tahrir qilinadigan matn deb biladi, ikkinçisi sözni millatni uyğotuvçi ovoz deb.', { x: M, y: 6.05, w: tw, h: 0.45, fontSize: 14, italic: true, color: C.accent5, margin: 0, isTextBox: true });
  s.addNotes('Niqob, dialog, hududiy koʻchirish va poetik metafora boʻyicha qiyos. Fors tilidan oʻzbek tiliga oʻtish milliy uygʻonish akti sifatida.');
}

// =============== Xulosa ===============
pres.addSection({ title: 'Xulosa' });
{
  const s = pres.addSlide({ masterName: 'CLOSING_DARK', sectionTitle: 'Xulosa' });
  s.addText('I bob xulosasi', { placeholder: 'title' });
  const X = [
    ['Tarixiy-tipologik hodisa', 'Amerika maʼrifatparvarligi va Turkiston jadidçiligi bevosita aloqasiz, ammo öxşaş omillar natijasida şakllangan: mustamlaka qaramligi, anʼanaviy institutlar inqirozi, matbuot, maʼrifatdan siyosiy talabga ösiş.'],
    ['Ikki kamolot modeli', 'Franklinning "özini özi yaratgan inson" modeli individual va pragmatik; Fitratning ideali jamoaviy: şaxs kamoloti millat najotining şarti.'],
    ['Janr va poetika', 'Janrlar vazifasiga köra beşta guruhga birlaşadi, lirika faqat Fitratda yetakçi. Niqob Franklinda xalqona-hajviy, Fitratda "nufuzli begona"; tafakkur "kitob" va "hayqiriq" metaforalarida.'],
  ];
  const cw = (W - 2 * M - 0.8) / 3;
  X.forEach(([k, t], i) => {
    const x = M + i * (cw + 0.4), y = 1.75;
    s.addText(String(i + 1), { x, y, w: 1, h: 0.95, fontFace: THEME.headFontFace, fontSize: 48, bold: true, color: C.accent3, margin: 0, isTextBox: true, valign: 'top' });
    s.addText(k, { x, y: y + 1.05, w: cw, h: 0.75, fontSize: 19, bold: true, color: C.background1, margin: 0, isTextBox: true, valign: 'top' });
    s.addText(t, { x, y: y + 1.85, w: cw, h: 2.9, fontSize: 15, color: C.background2, margin: 0, isTextBox: true, valign: 'top' });
  });
  s.addNotes('Bob xulosasi qoralamadagi xulosalar asosida uch fikrga jamlangan.');
}
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: 'Xulosa' });
  s.addText('Muhokama uçun savollar', { placeholder: 'title' });
  img(s, 'buxoro-labihovuz.jpg', W - M - 4.3, 1.5, 4.3, 4.9, 'Buxoro, Labi hovuz, 1911');
  s.addText('Buxoro, Labi hovuz, 1911', { x: W - M - 4.3, y: 6.45, w: 4.3, h: 0.3, fontSize: 10, color: C.accent5, margin: 0, isTextBox: true });
  const Q = [['1.1', 'Nima uçun maʼrifat harakatlari markazda emas, imperiya çekkasida kuçli böladi?'], ['1.2', '"Erkin şaxs" va "komil inson" bir-birini töldiradimi yoki inkor etadimi?'], ['1.3', 'Nega ikki adib ham öz fikrini töqima muallif yoki çet ellik tilidan aytadi?']];
  Q.forEach(([n, q], i) => {
    const y = 1.6 + i * 1.6;
    s.addShape(pres.shapes.OVAL, { x: M, y, w: 0.9, h: 0.9, fill: { color: C.accent3 }, line: { type: 'none' }, objectName: 'q' + n });
    s.addText(n, { x: M, y, w: 0.9, h: 0.9, fontSize: 16, bold: true, color: C.text2, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    s.addText(q, { x: M + 1.2, y: y - 0.05, w: W - 2 * M - 5.8, h: 1.1, fontFace: THEME.headFontFace, fontSize: 20, color: C.text1, margin: 0, isTextBox: true, valign: 'middle' });
  });
  s.addNotes('Har bir paragrafdan bittadan savol: seminar yoki darsda muhokama uchun.');
}
{
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: 'Xulosa' });
  s.addText('Asosiy adabiyotlar', { placeholder: 'title' });
  const R = [
    'Жирмунский В.М. Сравнительное литературоведение: Восток и Запад. – Л.: Наука, 1979.',
    'Дюришин Д. Теория сравнительного изучения литературы. – М.: Прогресс, 1979.',
    'Remak H. Comparative Literature, Its Definition and Function. – Carbondale, 1961.',
    'May H.F. The Enlightenment in America. – New York: Oxford University Press, 1976.',
    'Khalid A. The Politics of Muslim Cultural Reform: Jadidism in Central Asia. – Berkeley, 1998.',
    'Franklin B. The Autobiography of Benjamin Franklin / Ed. by L.W. Labaree et al. – New Haven: Yale University Press, 1964.',
    'Fitrat A. Tanlangan asarlar. 1–4-jildlar. – T.: Maʼnaviyat, 2000–2006.',
    'Jabborov E. Jahon maʼrifatçilik adabiyoti: Ğarbiy Yevropa va özbek adabiyotining qiyosiy tahlili: PhD dis. avtoref. – Toşkent.',
    'Xudoyberdiyev J.L. Amerika maʼrifatçilik davri va özbek jadid adabiyotida adabiy-siyosiy masalalar talqini: PhD diss. avtoref. – T.: ÖzDJTU, 2025.',
  ];
  s.addText(R.map((t, i) => ({ text: t, options: { bullet: { type: 'number' }, breakLine: i < R.length - 1 } })), { x: M, y: 1.5, w: W - 2 * M, h: 5.2, fontSize: 16, color: C.text1, margin: 0, valign: 'top', paraSpaceAfter: 12, isTextBox: true });
  s.addNotes('Toʻliq roʻyxat I bob qoralamasining adabiyotlar qismida (68 ta manba).');
}

(async () => {
  require('fs').mkdirSync(path.dirname(OUT), { recursive: true });
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('written', OUT);
})();
