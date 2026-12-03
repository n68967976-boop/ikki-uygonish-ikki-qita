/* ================================================================
   "IKKI UYG'ONISH — IKKI QIT'A" — SAYT MAZMUNI
   ----------------------------------------------------------------
   Saytdagi deyarli barcha matnlar shu faylda: dissertatsiya rejasi
   (bekatlar), vaqt chizig'i, o'yin, manbalar. Dizayn index.html da.

   QOIDALAR:
   1. Matn faqat qo'shtirnoq "..." ichida o'zgartiriladi.
   2. Matn ichida qo'shtirnoq kerak bo'lsa: \"Munozara\" yoki «Munozara».
      Tutuq belgisi (') oddiy yoziladi: o'zbek, g'oya.
   3. Vergul (,) va qavslar [ ] { } saqlansin.
   4. Yangi element qo'shish uchun mavjudidan nusxa oling.
   ================================================================ */
window.SAYT = {

/* ---------- 0. DISSERTATSIYA MAVZUSI ---------- */
mavzu: "Amerika va oʻzbek adabiyotida maʼrifatparvarlik va milliy uygʻonish gʻoyalarining badiiy talqini",
mavzuIzoh: "(B.Franklin va A.Fitrat asarlari misolida)",
muallif: "Ilyasova Nadira Dosmurat qizi",
muassasa: "Oʻzbekiston davlat jahon tillari universiteti",
ixtisoslik: "10.00.06 – Qiyosiy adabiyotshunoslik, chogʻishtirma tilshunoslik va tarjimashunoslik",

/* ---------- 1. TADQIQOT: dolzarblik, yangilik, maqsad, metod ---------- */
tadqiqot: [
 {k:"Dolzarblik", t:"Qatag'on qurbonlari merosini o'rganish davlat siyosati darajasidagi vazifa (PQ-270, 2024). Fitrat tavalludining 140 yilligi uning ijodini jahon adabiyoti kontekstida ko'rishni talab qiladi. Amerika ma'rifatparvarligi bilan qiyos jadid adabiyotining umuminsoniy ma'nosini ochadi."},
 {k:"Ilmiy yangilik", t:"B.Franklin va A.Fitrat ijodi alohida juftlik sifatida ilk bor monografik planda tipologik qiyoslanadi (J.Xudoyberdiyev ishida T.Peyn – Fitrat juftligi olingan). G'arbdagi \"erkin shaxs\" va Sharqdagi \"komil inson\" g'oyalarining adabiy sintezi, janrlar tipologiyasi va siyosiy publitsistika qiyosi birinchi marta yaxlit tizimda ko'riladi."},
 {k:"Maqsad", t:"Franklin va Fitrat asarlarida ma'rifatparvarlik va milliy uyg'onish g'oyalarining badiiy talqinini qiyosiy-tipologik yo'sinda ochib berish, o'xshashlik va farqlarning tarixiy-madaniy sabablarini aniqlash."},
 {k:"Metod", t:"Qiyosiy-tipologik, tarixiy-qiyosiy, germenevtik va biografik tahlil. Nazariy tayanch: V.Jirmunskiyning tipologik o'xshashlik konsepsiyasi (bevosita aloqasiz paydo bo'lgan o'xshash hodisalar) va H.Remakning adabiyotni siyosat, tarix, din kabi boshqa sohalar bilan qiyoslash tamoyili."}
],

/* ---------- 2. MA'RIFAT YO'LI: reja bo'yicha bekatlar ----------
   boblar: bob raqami, nomi (rejadagi kabi), bob xulosasi.
   bekatlar: raqam, nom (rejadagi kabi), g = asosiy g'oya,
   f = Franklin, z = Fitrat, q = qiyosiy xulosa, savol = auditoriyaga savol,
   rF / rZ = rasm fayli, iF / iZ = rasm izohi. */
boblar: [
 {bob:"I", nom:"MAʼRIFATPARVARLIK VA MILLIY UYGʻONISHNING ADABIY-NAZARIY ASOSLARI",
  xulosa:"Amerika ma'rifatparvarligi va Turkiston jadidchiligi bevosita aloqasiz, ammo o'xshash omillar (mustamlaka qaramligi, an'anaviy institutlar inqirozi, tashqi ma'rifiy tajriba, matbuot, ma'rifatdan siyosiy talabga o'sish) natijasida shakllangan tarixiy-tipologik hodisalardir. Franklinning \"o'zini o'zi yaratgan inson\" modeli individual va pragmatik, Fitratning ideali jamoaviy: shaxs kamoloti millat najotining sharti. Janrlar vazifasiga ko'ra beshta umumiy guruhga birlashadi, lirika esa faqat Fitratda yetakchi; niqob Franklinda xalqona-hajviy, Fitratda \"nufuzli begona\" shaklida, poetik tafakkur esa \"kitob\" va \"hayqiriq\" metaforalarida namoyon bo'ladi."},
 {bob:"II", nom:"FRANKLIN VA FITRAT ASARLARIDA MAʼRIFAT VA IJTIMOIY ISLOHOTLAR TALQINI",
  xulosa:"Ikkala adib uchun ma'rifat amaliy islohot dasturi: Franklinda fuqarolik tashabbusi va shaxsiy namuna, Fitratda maktab, matbuot va davlat islohoti. Ilm va axloq ular nazarida bir-birisiz yashamaydi."},
 {bob:"III", nom:"FRANKLIN VA FITRAT IJODIDA MILLIY UYGʻONISH VA MUSTAQILLIK GʻOYALARINING BADIIY IFODASI",
  xulosa:"Ikkala adibda ma'rifiy g'oya hurlik g'oyasiga o'sib chiqadi va adabiyot siyosiy kurash quroliga aylanadi. Franklinning yo'li mustaqil davlat bilan, Fitratniki fojia bilan yakunlangan, ammo g'oyaviy yo'nalish bir."}
],
bekatlar: [
 {raqam:"1.1", nom:"Amerika va Turkistonda maʼrifatparvarlik harakatining shakllanishi va ijtimoiy-tarixiy omillari.",
  g:"Ma'rifat harakati imperiya chekkasida, o'z ovozini izlayotgan jamiyatda tug'iladi.",
  f:"XVIII asr Britaniya mustamlakalari: matbaa, gazeta va obuna kutubxonalari (1731), Amerika falsafiy jamiyati (1743). Yevropa Ma'rifati g'oyalari protestant mehnat axloqi bilan qo'shiladi.",
  z:"XIX asr oxiri – XX asr boshi Turkiston: Rossiya imperiyasi va Buxoro amirligi. Jadidlar usuli savtiya maktablari, matbuot va Istanbul tahsili (Fitrat, 1909–1913) orqali islohot boshlaydi.",
  q:"Ikkala harakatning tayanchi bir: maktab, kitob va matbuot. Farq tarixiy vaqtda: Amerika ma'rifati Yevropa bilan zamondosh, jadidchilik esa unga bir yarim asr keyin o'z yo'lini topadi.",
  savol:"Nima uchun ma'rifat harakatlari markazda emas, imperiya chekkasida kuchli bo'ladi?",
  rF:"img/phila-library.jpg", iF:"Filadelfiya kutubxonasi binosi, W.Birch gravyurasi, 1800",
  rZ:"img/buxoro-kosh.jpg", iZ:"Buxoro, Ko'sh madrasa darvozasi. S.Prokudin-Gorskiy surati, 1911",
  qoralama:{holat:"Qoralama · ilmiy rahbar tekshiruvida", video:"video/bekat-1-1.mp4", poster:"video/bekat-1-1.jpg", matn:"1.1",
   tezislar:["Metod: V.M. Jirmunskiyning tarixiy-tipologik o'xshashliklar ta'limoti. Franklin va Fitrat o'rtasida bevosita aloqa yo'q: Fitrat Yevropa tilini bilmagan, zamonaviylikni turk tili orqali tanigan (A. Xolid).", "Amerikada to'rt omil: puritan-protestant merosi; Yevropa, ayniqsa J. Lokk g'oyalari; bosmaxona, gazeta, kutubxona va ilmiy jamiyatlar; Britaniya bilan siyosiy ziddiyat.", "Turkistonda besh omil: mustaqillikning boy berilishi (1853–1885); mustamlaka \"ma'rifati\"ga muqobil milliy dastur; Gasprali, Afg'oniy va Usmonli islohotchiligi ta'siri; yangi usul maktablari va matbuot; ma'rifiy dasturning siyosiy talabga o'sishi.", "Yetti tipologik o'xshashlik: mustamlaka sharoiti, shahar ahli tayanchi, din va aql murosasi, ma'rifiy infratuzilma, ma'rifatdan mustaqillik talabiga o'sish, publitsistik-didaktik janrlar, adibning \"vositachi-tarjimon\" roli.", "To'rt tafovut: metropoliya tili ichida yoki unga begona xalq; g'alaba yoki qatag'on; protestant individualizmi yoki \"komil inson\" va \"millat\"; bevosita yoki ikki bosqichli (turk tili orqali) qabul.", "\"Munozara\" Turkiston jadidchiligi uchun T. Peynning \"Common Sense\" pamfleti Amerika inqilobi uchun bajargan manifest vazifasini bajargan (II bobda batafsil)."]}},
 {raqam:"1.2", nom:"Gʻarb maʼrifatparvarligidagi “erkin shaxs” va Sharq falsafasidagi “komil inson” gʻoyalarining adabiy sintezi.",
  g:"Ikki madaniyat insonning kamoloti haqida ikki tilda gapiradi.",
  f:"\"Avtobiografiya\"dagi o'zini o'zi yaratgan inson (self-made man): 13 fazilat jadvali, mehnat va tartib orqali axloqiy kamolot.",
  z:"Tasavvufiy \"komil inson\" an'anasi Fitratning \"Rahbari najot\" va \"Oila\" asarlarida ijtimoiy-axloqiy dasturga aylanadi: tarbiyalangan shaxs millat najotining sharti.",
  q:"Ikkala konsepsiyada ham kamolot jamiyatga xizmat bilan o'lchanadi. Franklinda u individual va pragmatik, Fitratda ma'naviy va jamoaviy asosga ega.",
  savol:"\"Erkin shaxs\" va \"komil inson\" bir-birini to'ldiradimi yoki inkor etadimi?",
  rF:"img/franklin.jpg", iF:"Benjamin Franklin. J.S.Duplessis portreti, taxm. 1785",
  rZ:"img/buxoro-koshin.jpg", iZ:"Eski Buxoro koshinlari. S.Prokudin-Gorskiy surati, 1911",
  qoralama:{holat:"Qoralama · ilmiy rahbar tekshiruvida", video:"video/bekat-1-2.mp4", poster:"video/bekat-1-2.jpg", matn:"1.2",
   tezislar:["Amerika ma'rifatparvarligi dinga qarshi kurash yo'lini tutmagan (H.F. Mey). Shu sababli Franklinning \"erkin shaxs\" modeli jadidlarning \"komil inson\" modeliga Yevropa modelidan yaqinroq: bu juftlikni qiyoslashning ilmiy asosi.", "Franklin modeli: \"Avtobiografiya\"dagi axloqiy mukammallik loyihasi, 13 fazilat va kundalik o'z-o'zini tekshirish jadvali; fazilat inoyat emas, mashq va odat mahsuli.", "Franklin dinni inkor etmaydi, uni amaliy axloqqa aylantiradi: Xudoga eng maqbul xizmat insonlarga yaxshilik qilish. Bag'rikenglik dinlararo darajaga ko'tariladi (Konstantinopol muftiysi misoli).", "Sharq an'anasi: Ibn Arabiy, Azizuddin Nasafiy, Navoiy. Jadidlar \"komil inson\"ni xonaqohdan maktab, matbaa va jamoat maydoniga olib chiqdi (E. Jabborov).", "Fitrat modeli: shaxs kamoloti millat najotining sharti. \"Munozara\", \"Rahbari najot\", \"Oila\"; \"Sayha\"da Vatan sajdagoh, Ka'ba va qibla darajasiga ko'tariladi. Komil inson millat fidoyisi bilan qo'shiladi.", "Yo'nalish farqi: Franklinda \"pastdan yuqoriga\" (odatdan jamiyatga), Fitratda \"yuqoridan pastga\" (ilohiy haqiqat va millatdan shaxsga). Kamolot subyekti: individ yoki millat."]}},
 {raqam:"1.3", nom:"B. Franklin va A. Fitrat ijodida janrlar tipologiyasi hamda poetik tafakkur.",
  g:"G'oyani yetkazish usuli tanlangan janrning o'zida.",
  f:"Almanax, insho, pamflet, maktub, avtobiografiya. Niqobli muallif usuli: Silence Dogood (1722), Poor Richard (1732–1758).",
  z:"Munozara (bahs), sayohatnoma (\"Hind sayyohi bayonoti\"), she'riyat (\"Sayha\", 1911), drama, ilmiy asar (\"Adabiyot qoidalari\", 1926).",
  q:"Ikkalasida ham didaktik-publitsistik janrlar ustun va \"begona ko'z\" niqobi markaziy poetik vosita: o'z jamiyatiga tashqaridan qarash.",
  savol:"Nega ikki adib ham o'z fikrini to'qima muallif yoki chet ellik tilidan aytadi?",
  rF:"img/phila-high-street.jpg", iF:"Filadelfiya, High Street. W.Birch, 1800",
  rZ:"img/qiyomat-1935.jpg", iZ:"Fitratning \"Qiyomat\" asari, 1935-yilgi nashrdan sahifa",
  qoralama:{holat:"Qoralama · ilmiy rahbar tekshiruvida", video:"video/bekat-1-3.mp4", poster:"video/bekat-1-3.jpg", matn:"1.3",
   tezislar:["Janrlar nomiga ko'ra emas, vazifasiga ko'ra guruhlanadi. Uch mezon: roviy maqomi, didaktik strategiya, estetik vazifalar ierarxiyasi (D. Dyurishin metodologiyasi).", "Beshta umumiy tipologik guruh: niqobli roviy, dialogik, didaktik-axloqiy, satirik-allegorik siyosiy, avtobiografik-metaadabiy janrlar. Lirika faqat Fitratda yetakchi.", "Niqob: Franklinda \"gorizontal\" xalqona-hajviy niqob (Silence Dogood, Richard Saunders, Ota Avraam, Historicus); Fitratda senzuradan himoya qiluvchi \"nufuzli begona\" (yevropalik, hind sayyoh).", "Dialog: Franklinda o'z-o'zini tanqid (\"Franklin va Podagra\", 1780); Fitratda ikki dunyoqarash to'qnashuvi (\"Munozara\"), dalil islomning o'z manbalaridan.", "Hududiy ko'chirish: \"Prussiya qirolining farmoni\" (satira, mistifikatsiya) va \"Chin sevish\", \"Hind ixtilolchilari\" (fojiaviy-qahramonlik pafosi).", "Poetik tafakkur: Franklinda kitob va \"errata\" metaforasi, hayot tuzatib qayta nashr etiladigan matn; Fitratda so'z \"Sayha\", millatni uyg'otuvchi hayqiriq. Fors tilidan o'zbek tiliga o'tish milliy uyg'onish akti."]}},
 {raqam:"2.1", nom:"Franklinning “Avtobiografiya” va Fitratning “Munozara” asarlarida jaholatga qarshi kurash hamda ilm-fan targʻiboti.",
  g:"Jaholatga qarshi kurash ikki shaklda: shaxsiy namuna va ochiq bahs.",
  f:"\"Avtobiografiya\": mustaqil o'qish orqali o'zini tarbiyalash, Junto to'garagi (1727), obuna kutubxonasi, elektr tajribalari. Ilm kundalik foyda bilan o'lchanadi.",
  z:"\"Munozara\" (Istanbul, 1911): buxorolik mudarris va yevropalik o'rtasida yangi usul maktablari haqidagi bahs. Dunyoviy fanlarsiz millat taraqqiy etmasligi dalillar bilan isbotlanadi.",
  q:"Franklin ilmni hayotiy tajriba sifatida, Fitrat esa ikki dunyoqarash to'qnashuvi sifatida ko'rsatadi. Ikkalasida ham o'quvchi xulosani o'zi chiqaradi.",
  savol:"Bugungi ta'lim islohotida \"Munozara\"dagi qaysi dalillar hali ham dolzarb?",
  rF:"img/phila-prospect.jpg", iF:"Filadelfiyaning sharqiy manzarasi. Scull va Heap gravyurasi asosida, 1768",
  rZ:"img/buxoro-labihovuz.jpg", iZ:"Buxoro, Labi hovuzdagi Nodir devonbegi madrasasi. S.Prokudin-Gorskiy, 1911"},
 {raqam:"2.2", nom:"Jamiyatni modernizatsiya qilish: Franklinning pragmatik falsafasi va Fitratning jadidchilik islohotlari qiyosi.",
  g:"Modernizatsiya: pastdan tashabbus yoki yuqoridan islohot.",
  f:"Amaliy loyihalar: o't o'chirish jamiyati (1736), Pensilvaniya kasalxonasi (1751), Filadelfiya akademiyasi (1751), pochta islohoti, chaqmoq qaytargich.",
  z:"Buxoro Xalq Respublikasida maorif noziri: yangi maktablar, yoshlarni Germaniyaga o'qishga yuborish (1922), \"Chig'atoy gurungi\" (1918), til va atamalar islohoti.",
  q:"Franklinning islohotlari fuqarolik jamiyati tashabbusi, Fitratniki davlat va ma'rifat orqali yuqoridan o'zgarish. Muhit farqi usulni belgilaydi.",
  savol:"Islohotning qaysi yo'li barqarorroq: jamoat tashabbusimi yoki davlat dasturimi?",
  rF:"img/phila-port.jpg", iF:"Filadelfiya shahri va porti. W.Birch, 1800",
  rZ:"img/buxoro-chorminor.jpg", iZ:"Buxoro ko'chasi, oldinda Chor Minor. S.Prokudin-Gorskiy, 1911"},
 {raqam:"2.3", nom:"Ikki ijodkor merosida diniy bagʻrikenglik, axloqiy poklanish va milliy qadriyatlar sintezi.",
  g:"Din va ma'rifat qarama-qarshi emas.",
  f:"\"Avtobiografiya\"da Franklin istalgan voiz uchun ochiq bino qurilishini qo'llab-quvvatlaganini yozadi: hatto Konstantinopol muftiysi ham u yerda minbar topishi mumkin edi.",
  z:"\"Hind sayyohi bayonoti\"da xurofot va aqidaparastlik tanqid qilinadi, islom ilm bilan uyg'un ko'rsatiladi. \"Oila\"da axloqiy poklanish milliy qadriyatlar bilan bog'lanadi.",
  q:"Ikkala adib ham dinni inkor etmaydi, balki uni axloq va bag'rikenglik manbai sifatida talqin qiladi. Franklinda bu deizm, Fitratda islomni isloh qilish orqali keladi.",
  savol:"Bag'rikenglik g'oyasi ikki adibda qanday tarixiy ehtiyojdan tug'ilgan?",
  rF:"img/phila-high-street.jpg", iF:"Filadelfiya, Birinchi presviterian cherkovi. W.Birch, 1800",
  rZ:"img/buxoro-bahouddin.jpg", iZ:"Bahouddin Naqshband maqbarasi darvozasi. S.Prokudin-Gorskiy, 1911"},
 {raqam:"3.1", nom:"Franklin va Fitrat asarlarida milliy oʻzlikni anglash va hurlik gʻoyasining badiiy evolyutsiyasi.",
  g:"Ma'rifiy g'oyadan hurlik g'oyasiga.",
  f:"\"Join, or Die\" karikaturasi (1754), Shtamp to'g'risidagi qonunga qarshi kurash (1765), Mustaqillik deklaratsiyasi (1776).",
  z:"\"Sayha\" (1911) she'riy da'vatidan \"Chin sevish\" va \"Hind ixtilolchilari\" (1920) dramalariga, so'ng \"Abulfayzxon\" (1924) fojiasiga: islohotdan mustaqillik g'oyasiga.",
  q:"Ikkala adibda ham milliy o'zlik avval madaniy, keyin siyosiy shaklga kiradi. Franklin bu yo'lni davlat qurilishi bilan yakunlaydi, Fitrat esa uni sahnada fojia sifatida ko'rsatadi.",
  savol:"Hurlik g'oyasi qaysi bosqichda adabiyotdan siyosatga o'tadi?",
  rF:"img/declaration.jpg", iF:"\"Mustaqillik deklaratsiyasi\". J.Trumbull, 1819 (markazda Franklin)",
  rZ:"img/buxoro-kalon.jpg", iZ:"Buxoro, Kalon minorasi yonidagi ko'cha. S.Prokudin-Gorskiy, 1905–1915"},
 {raqam:"3.2", nom:"Siyosiy publisistika kuchi: Franklinning insholari va Fitratning “Hind ixtilolchilari” dramasida vatanparvarlik pafosi.",
  g:"Bir imperiyaga qarshi ikki qalam.",
  f:"\"Rules by Which a Great Empire May Be Reduced to a Small One\" va \"An Edict by the King of Prussia\" (1773): Britaniya mustamlaka siyosatiga satira.",
  z:"\"Hind ixtilolchilari\": hind yoshlarining ingliz mustamlakachiligiga qarshi kurashi. Uzoq yurt niqobi ostida Turkiston ozodligi g'oyasi aytiladi.",
  q:"Ikkala adib ham Britaniya imperiyasi mustamlakachiligini nishonga oladi. Franklin kulgi va kinoya, Fitrat qahramonlik pafosi va fojia orqali ta'sir qiladi.",
  savol:"Satira yoki pafos: qaysi biri o'quvchini tezroq harakatga undaydi?",
  rF:"img/phila-prospect.jpg", iF:"Filadelfiya, 1768: Britaniya mustamlakasi davri",
  rZ:"img/buxoro-amir.jpg", iZ:"Buxoro amiri Olimxon. S.Prokudin-Gorskiy, 1911"},
 {raqam:"3.3", nom:"Dunyoqarashlar mushtarakligi: Amerika maʼrifatparvarligi va Oʻzbek milliy uygʻonish adabiyotining oʻzaro oʻxshash va farqli jihatlari.",
  g:"O'xshashlik ta'sirdan emas, tarixiy vazifaning birligidan.",
  f:"O'xshash: ma'rifat ozodlik sharti; niqob va didaktika; matbuot va maktab; mustamlakachilikka qarshi ovoz.",
  z:"Farqli: Franklinda protestant pragmatizmi va g'alaba bilan tugagan inqilob; Fitratda islomiy-ma'naviy asos, amirlik va sovet tuzumi, 1938-yilgi qatag'on.",
  q:"Ikki adib bir-birini bilmagan. Ularni o'xshash tarixiy bosqich va adolatsiz hokimiyatga qarshi ma'rifat g'oyasi birlashtiradi. Bu V.Jirmunskiy ta'riflagan tipologik o'xshashlikning yorqin namunasi.",
  savol:"Bevosita ta'sir bo'lmasa, qiyosiy tadqiqot nimani isbotlaydi?",
  rF:"img/franklin.jpg", iF:"Benjamin Franklin (1706–1790)",
  rZ:"img/fitrat-portret.jpg", iZ:"Abdurauf Fitrat (1886–1938), Buxoro, 1908"}
],
umumiyXulosa:"Franklin va Fitrat ijodi ma'rifatparvarlik va milliy uyg'onish g'oyalarining turli madaniyatlarda o'xshash badiiy shakl topishini ko'rsatadi. Ikkala adib uchun ham adabiyot jamiyatni o'zgartirish vositasi: maktab, matbuot, niqob va satira orqali u o'quvchini jaholatdan ozodlikka yetaklaydi. Tadqiqot natijalari qiyosiy adabiyotshunoslik, jadid adabiyoti va Amerika adabiyoti tarixi fanlarini o'qitishda foydalanish uchun mo'ljallangan.",

/* ---------- 3. ADABIYOT VA SIYOSAT ----------
   Har bir juftlik: mavzu, Franklin asari, Fitrat asari, izoh. */
siyosat: [
 {m:"Ta'lim siyosatga aylanganda", f:"Proposals Relating to the Education of Youth in Pensilvania (1749)", z:"Munozara (1911)", t:"Maktab masalasi ikkalasida ham hokimiyat masalasi: kim o'qitadi, nima o'qitiladi, kim qaror qiladi."},
 {m:"Imperiyaga qarshi qalam", f:"An Edict by the King of Prussia (1773)", z:"Hind ixtilolchilari (1920)", t:"Ikkala asar ham Britaniya mustamlakachiligini nishonga oladi: biri satira, biri vatanparvarlik dramasi."},
 {m:"Despotizm anatomiyasi", f:"Rules by Which a Great Empire May Be Reduced to a Small One (1773)", z:"Abulfayzxon (1924)", t:"Zulm o'z-o'zini yemiradi: imperiya chetidan kichrayadi, taxt qon bilan sug'oriladi va qurib qoladi."}
],

/* ---------- 4. G'OYALAR XARITASI ----------
   n = tugma nomi, f = Franklin, z = Fitrat, s = farq sababi. */
axes: [
{n:"Shaxs kamoloti",f:"\"Avtobiografiya\" va 13 fazilat: inson o'zini mehnat, tartib va mashq orqali yaratadi.",z:"\"Rahbari najot\" va \"Oila\": axloq va ma'rifat orqali shaxs va millat najoti.",s:"Protestant etikasi va pragmatizm — islomiy axloq va ma'naviy najot g'oyasi."},
{n:"Ta'lim islohoti",f:"Yoshlar ta'limi haqidagi taklif (1749), obuna kutubxonasi (1731), Junto to'garagi.",z:"\"Munozara\" (1911): yangi usul maktablarini himoya qiluvchi bahs.",s:"Fuqarolik jamiyati tashabbusi — amirlik va mustamlaka to'siqlari ostidagi islohot."},
{n:"Niqob poetikasi",f:"Silence Dogood, Poor Richard, Ota Avraam niqoblari.",z:"Buxorolik mudarris va yevropalik, hind sayyohi niqoblari.",s:"Satirik-xalqona niqob — o'z jamiyatiga \"begona ko'z\" bilan qarash."},
{n:"Satira va tanqid",f:"Polly Baker nutqi, imperiyaga qarshi satira (1773).",z:"\"Qiyomat\" hikoyasi, \"Hind sayyohi bayonoti\".",s:"Ma'rifat davri ratsionalizmi — jadid islohotchiligi."},
{n:"Milliy o'zlik",f:"Britaniya mustamlaka siyosatiga satira; amerika o'zligining shakllanishi.",z:"\"Hind ixtilolchilari\", \"Abulfayzxon\": mustaqillik va hokimiyat inqirozi.",s:"G'alaba bilan tugagan inqilob — fojiali yakun topgan uyg'onish."},
{n:"Matbuot va ma'rifat",f:"The Pennsylvania Gazette (1729-yildan), Poor Richard almanaxi.",z:"Jadid matbuoti: \"Hurriyat\" gazetasi muharriri (1917).",s:"Bozorga asoslangan noshirlik — senzura sharoitidagi matbuot."}
],

/* ---------- 5. VAQT CHIZIG'I ----------
   [yil, "F" yoki "Z", "voqea", "g'oyalar xaritasidagi o'q nomi" yoki 0] */
ev: [
[1706,"F","Bostonda tug'ildi",0],
[1722,"F","Silence Dogood maktublari","Niqob poetikasi"],
[1727,"F","Junto to'garagi","Ta'lim islohoti"],
[1729,"F","The Pennsylvania Gazette noshiri","Matbuot va ma'rifat"],
[1731,"F","Filadelfiya obuna kutubxonasi","Ta'lim islohoti"],
[1732,"F","Poor Richard's Almanack","Niqob poetikasi"],
[1749,"F","Yoshlar ta'limi haqida taklif","Ta'lim islohoti"],
[1754,"F","\"Join, or Die\" karikaturasi","Milliy o'zlik"],
[1771,"F","\"Avtobiografiya\" yozila boshlandi","Shaxs kamoloti"],
[1773,"F","Imperiyaga qarshi ikki pamflet","Satira va tanqid"],
[1776,"F","Mustaqillik deklaratsiyasini imzoladi","Milliy o'zlik"],
[1790,"F","Filadelfiyada vafot etdi",0],
[1886,"Z","Buxoroda tug'ildi",0],
[1911,"Z","\"Munozara\", Istanbul","Ta'lim islohoti"],
[1911,"Z","\"Sayha\" she'rlar to'plami","Milliy o'zlik"],
[1912,"Z","\"Hind sayyohi bayonoti\"","Niqob poetikasi"],
[1915,"Z","\"Rahbari najot\"","Shaxs kamoloti"],
[1917,"Z","\"Hurriyat\" gazetasi muharriri","Matbuot va ma'rifat"],
[1920,"Z","\"Hind ixtilolchilari\"","Milliy o'zlik"],
[1923,"Z","\"Qiyomat\" hikoyasi","Satira va tanqid"],
[1924,"Z","\"Abulfayzxon\" dramasi","Milliy o'zlik"],
[1926,"Z","\"Adabiyot qoidalari\"","Ta'lim islohoti"],
[1938,"Z","Qatag'on qurboni bo'ldi",0]
],

/* ---------- 6. ADIBLAR ASARLARI ----------
   ["asar nomi", "yil", "niqob" | "satira" | "shaxs" | "drama" | "ilmiy" | "she'r"] */
wf: [
  ["Silence Dogood maktublari","1722","niqob"],
  ["Poor Richard's Almanack","1732–1758","niqob"],
  ["The Way to Wealth","1758","niqob"],
  ["Rules by Which a Great Empire May Be Reduced to a Small One","1773","satira"],
  ["An Edict by the King of Prussia","1773","satira"],
  ["Avtobiografiya","1771–1790","shaxs"]
],
wz: [
  ["Munozara","1911","niqob"],
  ["Sayha","1911","she'r"],
  ["Hind sayyohi bayonoti","1912","niqob"],
  ["Rahbari najot","1915","shaxs"],
  ["Hind ixtilolchilari","1920","drama"],
  ["Abulfayzxon","1924","drama"],
  ["Adabiyot qoidalari","1926","ilmiy"]
],

/* ---------- 7. "KIMNIKI?" O'YINI ----------
   ["savol", "F" yoki "Z", "izoh"] */
qs: [
["16 yoshida beva ayol niqobi ostida satirik maktublar yozgan.","F","Silence Dogood maktublari, 1722-yil."],
["Buxorolik mudarris va yevropalik o'rtasida yangi usul maktablari haqida bahs yozgan.","Z","\"Munozara\", Istanbul, 1911-yil."],
["Hind yoshlarining ingliz mustamlakachiligiga qarshi kurashini drama qilgan.","Z","\"Hind ixtilolchilari\", 1920-yil."],
["Britaniya siyosatini Prussiya qiroli farmoni tilida masxara qilgan.","F","\"An Edict by the King of Prussia\", 1773-yil."],
["O'z jamiyatini chet ellik sayyoh ko'zi bilan tanqid qilgan.","Z","\"Hind sayyohi bayonoti\", 1912-yil."],
["Hatto Konstantinopol muftiysi ham minbar topadigan ochiq bino qurilishini qo'llagan.","F","\"Avtobiografiya\"da yozilgan."],
["Hokimiyat inqirozi va xiyonatni tarixiy dramada fojiaviy tasvirlagan.","Z","\"Abulfayzxon\", 1924-yil."],
["Fazilatlarni jadval asosida haftama-hafta mashq qilganini yozgan.","F","\"Avtobiografiya\"ning 2-qismi."],
["Buxoro yoshlarini o'qish uchun Germaniyaga yuborishda bosh-qosh bo'lgan.","Z","Buxoro Xalq Respublikasi maorif noziri, 1922-yil."],
["Obunaga asoslangan kutubxona tashkil qilgan.","F","Library Company of Philadelphia, 1731-yil."]
],

/* ---------- 8. 13 FAZILAT ---------- */
vs: ["Mo'tadillik","Sukut","Tartib","Qat'iyat","Tejamkorlik","Mehnatsevarlik","Samimiyat","Adolat","Me'yor","Pokizalik","Xotirjamlik","Iffat","Kamtarlik"],

/* ---------- 9. "SAVOL BERING" QO'SHIMCHA JAVOBLAR ----------
   k = kalit so'zlar, t = javob. Bekatlar va g'oyalar xaritasi avtomatik qo'shiladi. */
savolJavob: [
{k:"franklin tarjimai hol",t:"Benjamin Franklin 1706-yilda Bostonda tug'ilgan, 1790-yilda Filadelfiyada vafot etgan. Noshir, jurnalist, olim, diplomat; Mustaqillik deklaratsiyasi (1776) va AQSH Konstitutsiyasini (1787) imzolaganlardan biri."},
{k:"fitrat tarjimai hol",t:"Abdurauf Fitrat 1886-yilda Buxoroda tug'ilgan. 1909–1913-yillarda Istanbulda tahsil olgan. Buxoro Xalq Respublikasida maorif va xorijiya noziri bo'lgan. 1938-yilda qatag'on qurboni bo'lgan."},
{k:"munozara",t:"\"Munozara\" (Istanbul, 1911) — buxorolik mudarris va yevropalik o'rtasidagi yangi usul maktablari haqidagi bahs. G'oya ikki dunyoqarash to'qnashuvi orqali isbotlanadi."},
{k:"hind ixtilolchilari drama",t:"\"Hind ixtilolchilari\" (1920) — hind yoshlarining ingliz mustamlakachiligiga qarshi kurashi haqidagi drama. Uzoq yurt niqobi ostida Turkiston ozodligi g'oyasi aytiladi."},
{k:"abulfayzxon drama",t:"\"Abulfayzxon\" (1924) — tarixiy fojia: hokimiyat inqirozi, zulm va xiyonat; o'tmish orqali zamonani tanqid."},
{k:"avtobiografiya fazilat",t:"Franklinning \"Avtobiografiya\"si 1771–1790-yillarda to'rt qismda yozilgan va tugallanmagan. 2-qismda 13 fazilatni jadval asosida mashq qilish tasvirlanadi."},
{k:"tipologik qiyos metod kontakt ta'sir jirmunskiy remak",t:"Franklin va Fitrat o'rtasida bevosita aloqa hujjatlashtirilmagan. Shuning uchun asosiy usul tarixiy-tipologik qiyos: o'xshash ijtimoiy-madaniy bosqichda o'xshash g'oyaviy-badiiy hodisalar paydo bo'ladi (V.Jirmunskiy). H.Remak adabiyotni siyosat va tarix bilan qiyoslashni ham qiyosiy adabiyotshunoslik vazifasi deb biladi."},
{k:"dolzarblik yangilik",t:"Dolzarblik: qatag'on qurbonlari merosini o'rganish (PQ-270, 2024) va Fitrat 140 yilligi. Yangilik: Franklin va Fitrat ilk bor alohida juftlik sifatida monografik planda qiyoslanadi."}
],

/* ---------- 10. ASOSIY ADABIYOTLAR ---------- */
refs: [
  "Жирмунский В.М. Сравнительное литературоведение: Восток и Запад. – Л.: Наука, 1979.",
  "Remak H. Comparative Literature, Its Definition and Function // Comparative Literature: Method and Perspective. – Carbondale, 1961.",
  "Isaacson W. Benjamin Franklin: An American Life. – New York: Simon & Schuster, 2003.",
  "Khalid A. The Politics of Muslim Cultural Reform: Jadidism in Central Asia. – Berkeley: University of California Press, 1998.",
  "Allworth E. Evading Reality: The Devices of 'Abdalrauf Fitrat. – Leiden: Brill, 2002.",
  "Qosimov B. Milliy uyg'onish: jasorat, ma'rifat, fidoyilik. – T.: Ma'naviyat, 2002.",
  "Rizayev Sh. Jadid dramasi. – T.: Sharq, 1997.",
  "Xudoyberdiyev J.L. Amerika ma'rifatchilik davri va o'zbek jadid adabiyotida adabiy-siyosiy masalalar talqini: PhD diss. avtoref. – T.: O'zDJTU, 2025."
]

};
