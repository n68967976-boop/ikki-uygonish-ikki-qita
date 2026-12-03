# Saytga o'zgartirish kiritish bo'yicha qo'llanma

**Sayt:** https://ikki-uygonish.vercel.app
**GitHub ombori:** https://github.com/n68967976-boop/ikki-uygonish-ikki-qita

GitHub'da faylni o'zgartirsangiz, sayt taxminan 1 daqiqada **o'zi yangilanadi**.

---

## Qaysi fayl nima uchun

| Fayl | Ichida nima bor |
|---|---|
| `content.js` | Ro'yxatlar: vaqt chizig'i, g'oyalar xaritasi, asarlar, boblar, "Kimniki?" savollari, 13 fazilat, "Savol bering" javoblari, adabiyotlar |
| `index.html` | Bo'lim sarlavhalari va matnlari, "Maqola" bo'limi, dizayn |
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

**Dissertatsiya bobi nomini o'zgartirish** (4-bo'lim, `st:`):
```js
["1-bob","Ma'rifatparvarlik va milliy uyg'onish: nazariy-metodologik asoslar"],
```
Ikkinchi qo'shtirnoq ichidagi matnni almashtiring.

**O'yinga yangi savol qo'shish** (5-bo'lim, `qs:`). Mavjud qatordan nusxa olib, ro'yxatning oxiriga qo'shing:
```js
["Savol matni", "Z", "Izoh: asar nomi, yili."],
```
`"F"` Franklin, `"Z"` Fitrat degani.

**Vaqt chizig'iga voqea qo'shish** (2-bo'lim, `ev:`):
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
