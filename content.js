/* ================================================================
   "IKKI UYG'ONISH — IKKI QIT'A" — SAYT MAZMUNI
   ----------------------------------------------------------------
   Saytdagi ro'yxatlar, o'yin savollari, vaqt chizig'i va manbalar
   shu faylda. Dizayn va kod index.html da, ularga tegmang.

   QOIDALAR (xato qilmaslik uchun):
   1. Matn faqat qo'shtirnoq "..." ichida o'zgartiriladi.
   2. Matn ichida qo'shtirnoq kerak bo'lsa, oldiga \ qo'ying: \"Munozara\"
      Tutuq belgisi (') oddiy yoziladi: o'zbek, g'oya.
   3. Har bir element oxiridagi vergul (,) va qavslar [ ] { } saqlansin.
   4. Yangi qator qo'shish uchun mavjud qatordan nusxa olib, keyin o'zgartiring.
   ================================================================ */
window.SAYT = {

/* ---------- 1. G'OYALAR XARITASI (qiyos o'qlari) ----------
   n = tugma nomi, f = Franklin, z = Fitrat, s = farq sababi.
   Diqqat: vaqt chizig'idagi oxirgi ustun shu "n" nomlariga bog'langan. */
axes: [
{n:"Shaxs kamoloti",f:"\"Avtobiografiya\" va 13 fazilat: inson o'zini mehnat, tartib va mashq orqali yaratadi.",z:"\"Rahbari najot\" va \"Oila\": axloq va ma'rifat orqali shaxs va millat najoti.",s:"Protestant etikasi va pragmatizm — islomiy axloq va ma'naviy najot g'oyasi."},
{n:"Ta'lim islohoti",f:"Yoshlar ta'limi haqidagi taklif (1749), obuna kutubxonasi (1731), Junto klubi.",z:"\"Munozara\" (1909): yangi usul maktablarini himoya qiluvchi bahs.",s:"Fuqarolik jamiyati tashabbusi — amirlik va mustamlaka to'siqlari ostidagi islohot."},
{n:"Niqob poetikasi",f:"Silence Dogood, Poor Richard, Ota Avraam niqoblari.",z:"Buxorolik mudarris va yevropalik, hind sayyohi niqoblari.",s:"Satirik-xalqona niqob — o'z jamiyatiga \"begona ko'z\" bilan qarash."},
{n:"Satira va tanqid",f:"Polly Baker nutqi, imperiyaga qarshi satira (1773).",z:"\"Qiyomat\" hikoyasi, \"Hind sayyohi bayonoti\".",s:"Ma'rifat davri ratsionalizmi — jadid islohotchiligi."},
{n:"Milliy o'zlik",f:"Britaniya mustamlaka siyosatiga satira; amerika o'zligining shakllanishi.",z:"Vatan obrazi she'riyatda; \"Abulfayzxon\" dramasida hokimiyat inqirozi.",s:"G'alaba bilan tugagan inqilob — fojiali yakun topgan uyg'onish."},
{n:"Matbuot va ma'rifat",f:"The Pennsylvania Gazette (1729-yildan), Poor Richard almanaxi.",z:"Jadid matbuoti va noshirlik faoliyati.",s:"Bozorga asoslangan noshirlik — senzura sharoitidagi matbuot."}],

/* ---------- 2. VAQT CHIZIG'I ----------
   [yil, "F" (Franklin) yoki "Z" (Fitrat), "voqea", "g'oyalar xaritasidagi o'q nomi" yoki 0] */
ev: [

[1706,"F","Bostonda tug'ildi",0],
[1722,"F","Silence Dogood maktublari","Niqob poetikasi"],
[1727,"F","Junto klubi","Ta'lim islohoti"],
[1729,"F","The Pennsylvania Gazette noshiri","Matbuot va ma'rifat"],
[1731,"F","Filadelfiya obuna kutubxonasi","Ta'lim islohoti"],
[1732,"F","Poor Richard's Almanack","Niqob poetikasi"],
[1749,"F","Yoshlar ta'limi haqida taklif","Ta'lim islohoti"],
[1758,"F","The Way to Wealth","Shaxs kamoloti"],
[1771,"F","\"Avtobiografiya\" yozila boshlandi","Shaxs kamoloti"],
[1773,"F","Imperiyaga qarshi satira","Satira va tanqid"],
[1776,"F","Mustaqillik deklaratsiyasini imzoladi","Milliy o'zlik"],
[1790,"F","Filadelfiyada vafot etdi",0],
[1886,"Z","Buxoroda tug'ildi",0],
[1909,"Z","\"Munozara\", Istanbul","Ta'lim islohoti"],
[1912,"Z","\"Bayonoti sayyohi hindi\"","Niqob poetikasi"],
[1918,"Z","\"Chig'atoy gurungi\" jamiyati","Milliy o'zlik"],
[1923,"Z","\"Qiyomat\" hikoyasi","Satira va tanqid"],
[1924,"Z","\"Abulfayzxon\" dramasi","Milliy o'zlik"],
[1926,"Z","\"Adabiyot qoidalari\"","Ta'lim islohoti"],
[1938,"Z","Qatag'on qurboni bo'ldi",0]
],

/* ---------- 3. QO'LYOZMALAR STOLI ----------
   ["asar nomi", "yil", "niqob" | "satira" | "shaxs" | "drama" | "ilmiy"]
   "niqob" yozilsa, asar yonida "niqob" yorlig'i chiqadi. */
wf: [["Silence Dogood maktublari","1722","niqob"]
  ,["Poor Richard's Almanack","1732–1758","niqob"]
  ,["The Way to Wealth","1758","niqob"]
  ,["The Speech of Polly Baker","1747","satira"]
  ,["Rules by Which a Great Empire May Be Reduced to a Small One","1773","satira"]
  ,["Autobiography","1771–1790","shaxs"]],   // Franklin asarlari
wz: [["Munozara","1909","niqob"]
  ,["Bayonoti sayyohi hindi","1912","niqob"]
  ,["Rahbari najot","ma'rifiy risola","shaxs"]
  ,["Qiyomat","1923","satira"]
  ,["Abulfayzxon","1924","drama"]
  ,["Adabiyot qoidalari","1926","ilmiy"]],   // Fitrat asarlari

/* ---------- 4. MA'RIFAT YO'LI (dissertatsiya boblari) ----------
   ["bekat nomi", "bob mavzusi"] */
st: [["Kirish","Mavzuning dolzarbligi, maqsad va vazifalar, ilmiy yangilik"]
  ,["1-bob","Ma'rifatparvarlik va milliy uyg'onish: nazariy-metodologik asoslar"]
  ,["2-bob","Franklin va Fitrat asarlarida ma'rifat g'oyasining badiiy talqini"]
  ,["3-bob","Niqob, satira va didaktika: poetik vositalar qiyosi"]
  ,["Xulosa","Asosiy natijalar va amaliy tavsiyalar"]],

/* ---------- 5. "KIMNIKI?" O'YINI ----------
   ["savol", "F" yoki "Z" (to'g'ri javob), "izoh"] */
qs: [["16 yoshida beva ayol niqobi ostida satirik maktublar yozgan.","F","Silence Dogood maktublari, 1722-yil."],
["Buxorolik mudarris va yevropalik o'rtasida yangi usul maktablari haqida bahs yozgan.","Z","\"Munozara\", Istanbul, 1909-yil."],
["O'z jamiyatini chet ellik sayyoh ko'zi bilan tanqid qilgan.","Z","\"Bayonoti sayyohi hindi\", 1912-yil."],
["Almanaxda maqol va hikmatlar orqali mehnatsevarlik va tejamkorlikni targ'ib qilgan.","F","Poor Richard's Almanack."],
["Hokimiyat inqirozi va xiyonatni tarixiy dramada fojiaviy tasvirlagan.","Z","\"Abulfayzxon\", 1924-yil."],
["Fazilatlarni jadval asosida haftama-hafta mashq qilganini yozgan.","F","\"Avtobiografiya\"ning 2-qismi."],
["\"Chig'atoy gurungi\" adabiy-ilmiy jamiyatini tuzgan.","Z","Toshkent, 1918-yil."],
["Obunaga asoslangan kutubxona tashkil qilgan.","F","Library Company of Philadelphia, 1731-yil."]],

/* ---------- 6. 13 FAZILAT ---------- */
vs: ["Mo'tadillik"
  ,"Sukut"
  ,"Tartib"
  ,"Qat'iyat"
  ,"Tejamkorlik"
  ,"Mehnatsevarlik"
  ,"Samimiyat"
  ,"Adolat"
  ,"Me'yor"
  ,"Pokizalik"
  ,"Xotirjamlik"
  ,"Iffat"
  ,"Kamtarlik"],

/* ---------- 7. "SAVOL BERING" BILIMLAR BAZASI ----------
   k = kalit so'zlar (bo'sh joy bilan), t = javob matni */
savolJavob: [{k:"franklin tarjimai hol",t:"Benjamin Franklin 1706-yilda Bostonda tug'ilgan, 1790-yilda Filadelfiyada vafot etgan. Noshir, jurnalist, olim, diplomat; Mustaqillik deklaratsiyasi (1776) va AQSH Konstitutsiyasini (1787) imzolaganlardan biri."}, 
{k:"fitrat tarjimai hol",t:"Abdurauf Fitrat 1886-yilda Buxoroda tug'ilgan. 1909–1913-yillarda Istanbulda tahsil olgan. 1918-yilda \"Chig'atoy gurungi\" jamiyatini tuzgan. 1938-yilda qatag'on qurboni bo'lgan."}, 
{k:"munozara",t:"\"Munozara\" (Istanbul, 1909) — buxorolik mudarris va yevropalik o'rtasidagi yangi usul maktablari haqidagi bahs. G'oya ikki dunyoqarash to'qnashuvi orqali isbotlanadi."}, 
{k:"abulfayzxon drama",t:"\"Abulfayzxon\" (1924) — tarixiy drama: hokimiyat inqirozi, zulm va xiyonatning fojiaviy tasviri; o'tmish orqali zamonani tanqid."}, 
{k:"avtobiografiya fazilat",t:"Franklinning \"Avtobiografiya\"si 1771–1790-yillarda to'rt qismda yozilgan va tugallanmagan. 2-qismda 13 fazilatni jadval asosida mashq qilish tasvirlanadi."}, 
{k:"tipologik qiyos metod kontakt ta'sir",t:"Franklin va Fitrat o'rtasida bevosita aloqa hujjatlashtirilmagan. Shuning uchun asosiy usul — tarixiy-tipologik qiyos: turli davrlarda o'xshash ijtimoiy-madaniy bosqichda o'xshash g'oyaviy-badiiy hodisalar paydo bo'ladi (Jirmunskiy konsepsiyasi)."}, 
{k:"jadid jadidchilik ma'rifatparvarlik atama",t:"\"Ma'rifatparvarlik\" Franklinga nisbatan Yevropa-Amerika Ma'rifat davrini, Fitratga nisbatan jadid ma'rifatparvarligini anglatadi. Ikkisi bir xil ma'noda emas va bu farq tadqiqotda izohlanadi."}],

/* ---------- 8. O'QITUVCHILAR BURCHAGI: ASOSIY ADABIYOTLAR ---------- */
refs: ["Жирмунский В.М. Сравнительное литературоведение: Восток и Запад. – Л.: Наука, 1979."
  ,"Isaacson W. Benjamin Franklin: An American Life. – New York: Simon & Schuster, 2003."
  ,"Khalid A. The Politics of Muslim Cultural Reform: Jadidism in Central Asia. – Berkeley: University of California Press, 1998."
  ,"Allworth E. Evading Reality: The Devices of 'Abdalrauf Fitrat. – Leiden: Brill, 2002."
  ,"Qosimov B. Milliy uyg'onish: jasorat, ma'rifat, fidoyilik. – T.: Ma'naviyat, 2002."
  ,"Rizayev Sh. Jadid dramasi. – T.: Sharq, 1997."]

};
