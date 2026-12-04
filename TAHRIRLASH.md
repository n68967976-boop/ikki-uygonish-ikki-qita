# Saytga o'zgartirish kiritish bo'yicha qo'llanma

**Sayt:** https://ikki-uygonish.vercel.app
**GitHub ombori:** https://github.com/n68967976-boop/ikki-uygonish-ikki-qita

GitHub'da faylni o'zgartirsangiz, sayt taxminan 1 daqiqada **o'zi yangilanadi**.

**Yozuv:** saytdagi matnlar yangi lotin yozuvida: **ö, ğ, ş, ç** (oʻ, gʻ, sh, ch o'rniga). Yangi matn qo'shganda ham shu harflardan foydalaning. Inglizcha va ruscha nomlar, sarlavhalar (masalan, *Poor Richard*, *Which*, *Prosveshcheniye*) o'zgarmaydi. "Savol bering" qidiruvi eski yozuvda (o', sh) yozilgan savolni ham tushunadi.

---

## Qaysi fayl nima uchun

| Fayl | Ichida nima bor |
|---|---|
| `content.js` | Mavzu, dolzarblik va ilmiy yangilik, boblar, 9 ta bekat (reja paragraflari), adabiyot va siyosat juftliklari, vaqt chizig'i, g'oyalar xaritasi, asarlar, "Kimniki?" savollari, 13 fazilat, "Savol bering" javoblari, adabiyotlar |
| `index.html` | Bo'lim sarlavhalari, "Maqola" bo'limi, rasmlar manbasi, dizayn |
| `data/`, `video/` | Bob qoralamalarining to'liq matni va bekat videolari |
| `img/` | Rasmlar (Wikimedia Commons, jamoat mulki). Yangi rasm qo'shsangiz, shu papkaga yuklang |
| `vercel.json`, `.gitignore` | Sozlamalar, ularga tegmang |

`index.html` ichida har bir bo'lim oldida `<!-- ==== BO'LIM: ... ==== -->` belgisi bor. Shu so'zni qidirsangiz (Ctrl+F), kerakli joyni tez topasiz.

---

## 1-usul: brauzerdan, telefon yoki kompyuterda (eng oson)

1. https://github.com/n68967976-boop/ikki-uygonish-ikki-qita ni oching va hisobingizga kiring.
2. Kerakli faylni bosing, masalan `content.js`.
3. O'ng yuqoridagi **qalam** ✏️ belgisini bosing.
4. Matnni o'zgartiring.
5. Yashil **Commit changes…** tugmasini bosing. Oynada qisqa izoh yozing, masalan "1-bob nomi o'zgardi", va yana **Commit changes** ni bosing.
6. 1 daqiqa kuting va saytni yangilang. O'zgarish ko'rinadi.

## 2-usul: Claude orqali

Shu papkada Claude'ga nima o'zgarishi kerakligini yozing, masalan "1-bob nomini … ga o'zgartir". U faylni tahrirlab, GitHub'ga yuboradi.

---

## Misollar (`content.js` da)

**Bob nomini o'zgartirish** (`boblar:` bo'limi):
```js
{bob:"I", nom:"MAʼRIFATPARVARLIK VA MILLIY UYGʻONISHNING ADABIY-NAZARIY ASOSLARI",
```
`nom:` dan keyingi qo'shtirnoq ichidagi matnni almashtiring.

**Bekat matnini o'zgartirish** (`bekatlar:` bo'limi). Har bir bekatda:
- `raqam` — paragraf raqami ("2.1"), `nom` — rejadagi nomi;
- `g` — asosiy g'oya, `f` — Franklin, `z` — Fitrat, `q` — qiyosiy xulosa, `savol` — muhokama savoli;
- `rF`, `iF` — Franklin tomonidagi rasm va uning izohi; `rZ`, `iZ` — Fitrat tomonidagi rasm va izohi.

Rasmni almashtirish: rasmni `img/` papkasiga yuklang (GitHub'da **Add file → Upload files**), so'ng `rF:"img/yangi-rasm.jpg"` deb yozing.

**Bob qoralamasi (I bob):** bekatdagi `qoralama:` qismida holat yozuvi, video manzili va tezislar bor. To'liq matn `data/bob1.json` faylida. Qoralama yangilansa, Claude'ga yangi .docx faylni berib "qoralamani yangila" deb yozing: matn, tezislar va video qayta tayyorlanadi.

**Dolzarblik yoki ilmiy yangilik matni** (`tadqiqot:` bo'limi): `t:` dan keyingi matnni o'zgartiring.

**O'yinga yangi savol qo'shish** (`qs:` bo'limi). Mavjud qatordan nusxa olib, ro'yxatning oxiriga qo'shing:
```js
["Savol matni", "Z", "Izoh: asar nomi, yili."],
```
`"F"` Franklin, `"Z"` Fitrat degani.

**Vaqt chizig'iga voqea qo'shish** (`ev:` bo'limi):
```js
[1917,"Z","Voqea nomi",0],
```
Oxiridagi `0` o'rniga g'oyalar xaritasidagi o'q nomini yozsangiz, masalan `"Ta'lim islohoti"`, voqea bosilganda o'sha o'qqa o'tadi.

---

## Xato qilmaslik uchun 4 qoida

1. Faqat qo'shtirnoq `"..."` **ichidagi** matnni o'zgartiring.
2. Matn ichida qo'shtirnoq kerak bo'lsa, oldiga teskari chiziq qo'ying: `\"Munozara\"`.
3. Qator oxiridagi vergul `,` va qavslar `[ ]` `{ }` o'chib ketmasin.
4. Agar saytning bir bo'limi bo'sh chiqsa, qavs yoki vergul tushib qolgan bo'ladi. GitHub'da faylning **History** bo'limidan oldingi versiyaga qaytish mumkin yoki Claude'ga "saytni tekshir" deb yozing.

---

## Saytga kirish (umumiy parol bilan)

Sayt faqat parolni bilganlarga ochiq: `/kirish` sahifasida familiya, ism va umumiy parol yoziladi, brauzer 30 kun eslab qoladi. Shu sababli qoralama matnlarini qidiruv tizimlari va antiplagiat dasturlari ko'rmaydi.

| Fayl | Vazifasi |
|---|---|
| `middleware.js` | Kirmagan foydalanuvchini `/kirish` sahifasiga yo'naltiradi |
| `kirish.html` | Kirish sahifasi |
| `api/kirish.js`, `api/chiqish.js` | Parolni tekshirish, chiqish |

Vercel → Project → Settings → Environment Variables:
- `SITE_PASSWORD` — saytning umumiy paroli. Almashtirmoqchi bo'lsangiz, shu yerda o'zgartirib, **Deployments → Redeploy** qiling.
- `AUTH_SECRET` — tegmang. Uni o'zgartirsangiz, hamma qaytadan kirishi kerak bo'ladi.

Kim kirganini Vercel → **Logs** bo'limida "kirdi:" yozuvi bo'yicha ko'rish mumkin (familiya va ism bilan). Noto'g'ri parol urinishlari "notogri parol:" deb yoziladi.

---

## Saytning 3 tili (özbekça, ruscha, inglizça)

Yuqori menyudagi **Öz / Ру / En** tugmasi butun saytni almaştiradi, tanlov brauzerda eslab qolinadi. Havolaga `?til=ru` yoki `?til=en` qöşib ham yuboriş mumkin.

| Fayl | Ichida nima bor |
|---|---|
| `content.js` | Özbekça asl matn |
| `lang/ru.js` | Ruscha tarjima |
| `lang/en.js` | Inglizça tarjima |

Tarjima fayllari `content.js` bilan bir xil tartibda tuzilgan. `content.js` da matnni özgartirsangiz, şu matnning ruscha va inglizça tarjimasini ham yangilang, aks holda u tilda eski tarjima turadi. Bob qoralamasining töliq matni va videolar faqat özbekça.

---

## "Savol bering": bepul qidiruv

Hozir "Savol bering" bepul işlaydi, hech qanday kalit kerak emas. Qidiruv brauzerning özida bajariladi: sayt matnlari (bekatlar, tezislar, ğoyalar xaritasi, adabiyot va siyosat, tadqiqot, maqola) va I bob qoralamasi (`data/bob1.json`) xatboşilarga bölinadi, savolga eng mos 3 parça topiladi va manbasi (masalan, "1.2-bekat" yoki "I bob qoralamasi, 1.3-paragraf") bilan körsatiladi. Topilgan sözlar sariq rang bilan belgilanadi. Savolni oddiy gap bilan ham, kalit söz bilan ham yoziş mumkin. Yangi bob qoralamasi (masalan, `data/bob2.json`) qöşilganda, uni `index.html`dagi `buildIdx` ro'yxatiga qöşiş kerak.

## "Savol bering": sun'iy intellekt javobi (ixtiyoriy)

Savol odatdagi gap bilan yoziladi, kalit söz şart emas. Javobni `api/savol.js` Claude (Anthropic) orqali tayyorlaydi. U faqat sayt materiallariga tayanadi: `content.js`, I bob qoralamasi (`data/bob1.json`) va maqola. Javob tanlangan tilda (özbekça, ruscha, inglizça) beriladi.

Işlaşi uçun Vercel → Project → Settings → Environment Variables'da `ANTHROPIC_API_KEY` bölişi kerak (kalit console.anthropic.com'da olinadi, puli şu hisobdan yeçiladi). Kalit yöq bölsa yoki xato bersa, sayt yuqoridagi bepul qidiruvdan foydalanadi. Kim nima söraganini Vercel → Logs'da "savol:" yozuvi böyiça köriş mumkin.
