/* ================================================================
   "IKKI UYĞONIŞ — IKKI QIT'A" — SAYT MAZMUNI
   ----------------------------------------------------------------
   Saytdagi deyarli barça matnlar şu faylda: dissertatsiya rejasi
   (bekatlar), vaqt çiziği, öyin, manbalar. Dizayn index.html da.

   QOIDALAR:
   1. Matn faqat qöştirnoq "..." içida özgartiriladi.
   2. Matn içida qöştirnoq kerak bölsa: \"Munozara\" yoki «Munozara».
      Tutuq belgisi (') oddiy yoziladi: özbek, ğoya.
   3. Vergul (,) va qavslar [ ] { } saqlansin.
   4. Yangi element qöşiş uçun mavjudidan nusxa oling.
   ================================================================ */
window.SAYT = {

/* ---------- 0. DISSERTATSIYA MAVZUSI ---------- */
mavzu: "Amerika va özbek adabiyotida maʼrifatparvarlik va milliy uyğoniş ğoyalarining badiiy talqini",
mavzuIzoh: "(B.Franklin va A.Fitrat asarlari misolida)",
muallif: "Ilyasova Nadira Dosmurat qizi",
muassasa: "Özbekiston davlat jahon tillari universiteti",
ixtisoslik: "10.00.06 – Qiyosiy adabiyotşunoslik va tarjimaşunoslik",

/* ---------- 1. TADQIQOT: dolzarblik, yangilik, maqsad, metod ---------- */
tadqiqot: [
 {k:"Dolzarblik", t:"Qatağon qurbonlari merosini örganiş davlat siyosati darajasidagi vazifa (PQ-270, 2024). Fitrat tavalludining 140 yilligi uning ijodini jahon adabiyoti kontekstida körişni talab qiladi. Amerika ma'rifatparvarligi bilan qiyos jadid adabiyotining umuminsoniy ma'nosini oçadi."},
 {k:"Ilmiy yangilik", t:"B.Franklin va A.Fitrat ijodi alohida juftlik sifatida ilk bor monografik planda tipologik qiyoslanadi (J.Xudoyberdiyev işida T.Peyn – Fitrat juftligi olingan). Ğarbdagi \"erkin şaxs\" va Şarqdagi \"komil inson\" ğoyalarining adabiy sintezi, janrlar tipologiyasi va siyosiy publitsistika qiyosi birinçi marta yaxlit tizimda köriladi."},
 {k:"Maqsad", t:"Franklin va Fitrat asarlarida ma'rifatparvarlik va milliy uyğoniş ğoyalarining badiiy talqinini qiyosiy-tipologik yösinda oçib beriş, öxşaşlik va farqlarning tarixiy-madaniy sabablarini aniqlaş."},
 {k:"Metod", t:"Qiyosiy-tipologik, tarixiy-qiyosiy, germenevtik va biografik tahlil. Nazariy tayanç: V.Jirmunskiyning tipologik öxşaşlik konsepsiyasi (bevosita aloqasiz paydo bölgan öxşaş hodisalar) va H.Remakning adabiyotni siyosat, tarix, din kabi boşqa sohalar bilan qiyoslaş tamoyili."}
],

/* ---------- 2. MA'RIFAT YÖLI: reja böyiça bekatlar ----------
   boblar: bob raqami, nomi (rejadagi kabi), bob xulosasi.
   bekatlar: raqam, nom (rejadagi kabi), g = asosiy ğoya,
   f = Franklin, z = Fitrat, q = qiyosiy xulosa, savol = auditoriyaga savol,
   rF / rZ = rasm fayli, iF / iZ = rasm izohi. */
boblar: [
 {bob:"I", nom:"MAʼRIFATPARVARLIK VA MILLIY UYĞONIŞNING ADABIY-NAZARIY ASOSLARI", taqdimot:"taqdimot/I-bob-xulosa.pptx",
  xulosa:"Amerika ma'rifatparvarligi va Turkiston jadidçiligi bevosita aloqasiz, ammo öxşaş omillar (mustamlaka qaramligi, an'anaviy institutlar inqirozi, taşqi ma'rifiy tajriba, matbuot, ma'rifatdan siyosiy talabga ösiş) natijasida şakllangan tarixiy-tipologik hodisalardir. Franklinning \"özini özi yaratgan inson\" modeli individual va pragmatik, Fitratning ideali jamoaviy: şaxs kamoloti millat najotining şarti. Janrlar vazifasiga köra beşta umumiy guruhga birlaşadi, lirika esa faqat Fitratda yetakçi; niqob Franklinda xalqona-hajviy, Fitratda \"nufuzli begona\" şaklida, poetik tafakkur esa \"kitob\" va \"hayqiriq\" metaforalarida namoyon böladi."},
 {bob:"II", nom:"FRANKLIN VA FITRAT ASARLARIDA MAʼRIFAT VA IJTIMOIY ISLOHOTLAR TALQINI",
  xulosa:"Ikkala adib uçun ma'rifat amaliy islohot dasturi: Franklinda fuqarolik taşabbusi va şaxsiy namuna, Fitratda maktab, matbuot va davlat islohoti. Ilm va axloq ular nazarida bir-birisiz yaşamaydi."},
 {bob:"III", nom:"FRANKLIN VA FITRAT IJODIDA MILLIY UYĞONIŞ VA MUSTAQILLIK ĞOYALARINING BADIIY IFODASI",
  xulosa:"Ikkala adibda ma'rifiy ğoya hurlik ğoyasiga ösib çiqadi va adabiyot siyosiy kuraş quroliga aylanadi. Franklinning yöli mustaqil davlat bilan, Fitratniki fojia bilan yakunlangan, ammo ğoyaviy yönaliş bir."}
],
bekatlar: [
 {raqam:"1.1", nom:"Amerika va Turkistonda maʼrifatparvarlik harakatining şakllanişi va ijtimoiy-tarixiy omillari.",
  g:"Ma'rifat harakati imperiya çekkasida, öz ovozini izlayotgan jamiyatda tuğiladi.",
  f:"XVIII asr Britaniya mustamlakalari: matbaa, gazeta va obuna kutubxonalari (1731), Amerika falsafiy jamiyati (1743). Yevropa Ma'rifati ğoyalari protestant mehnat axloqi bilan qöşiladi.",
  z:"XIX asr oxiri – XX asr boşi Turkiston: Rossiya imperiyasi va Buxoro amirligi. Jadidlar usuli savtiya maktablari, matbuot va Istanbul tahsili (Fitrat, 1909–1913) orqali islohot boşlaydi.",
  q:"Ikkala harakatning tayançi bir: maktab, kitob va matbuot. Farq tarixiy vaqtda: Amerika ma'rifati Yevropa bilan zamondoş, jadidçilik esa unga bir yarim asr keyin öz yölini topadi.",
  savol:"Nima uçun ma'rifat harakatlari markazda emas, imperiya çekkasida kuçli böladi?",
  rF:"img/phila-library.jpg", iF:"Filadelfiya kutubxonasi binosi, W.Birch gravyurasi, 1800",
  rZ:"img/buxoro-kosh.jpg", iZ:"Buxoro, Köş madrasa darvozasi. S.Prokudin-Gorskiy surati, 1911",
  qoralama:{holat:"Qoralama · ilmiy rahbar tekşiruvida", video:"video/bekat-1-1.mp4", poster:"video/bekat-1-1.jpg", matn:"1.1",
   tezislar:["Metod: V.M. Jirmunskiyning tarixiy-tipologik öxşaşliklar ta'limoti. Franklin va Fitrat örtasida bevosita aloqa yöq: Fitrat Yevropa tilini bilmagan, zamonaviylikni turk tili orqali tanigan (A. Xolid).", "Amerikada tört omil: puritan-protestant merosi; Yevropa, ayniqsa J. Lokk ğoyalari; bosmaxona, gazeta, kutubxona va ilmiy jamiyatlar; Britaniya bilan siyosiy ziddiyat.", "Turkistonda beş omil: mustaqillikning boy berilişi (1853–1885); mustamlaka \"ma'rifati\"ga muqobil milliy dastur; Gasprali, Afğoniy va Usmonli islohotçiligi ta'siri; yangi usul maktablari va matbuot; ma'rifiy dasturning siyosiy talabga ösişi.", "Yetti tipologik öxşaşlik: mustamlaka şaroiti, şahar ahli tayançi, din va aql murosasi, ma'rifiy infratuzilma, ma'rifatdan mustaqillik talabiga ösiş, publitsistik-didaktik janrlar, adibning \"vositaçi-tarjimon\" roli.", "Tört tafovut: metropoliya tili içida yoki unga begona xalq; ğalaba yoki qatağon; protestant individualizmi yoki \"komil inson\" va \"millat\"; bevosita yoki ikki bosqiçli (turk tili orqali) qabul.", "\"Munozara\" Turkiston jadidçiligi uçun T. Peynning \"Common Sense\" pamfleti Amerika inqilobi uçun bajargan manifest vazifasini bajargan (II bobda batafsil)."]}},
 {raqam:"1.2", nom:"Ğarb maʼrifatparvarligidagi “erkin şaxs” va Şarq falsafasidagi “komil inson” ğoyalarining adabiy sintezi.",
  g:"Ikki madaniyat insonning kamoloti haqida ikki tilda gapiradi.",
  f:"\"Avtobiografiya\"dagi özini özi yaratgan inson (self-made man): 13 fazilat jadvali, mehnat va tartib orqali axloqiy kamolot.",
  z:"Tasavvufiy \"komil inson\" an'anasi Fitratning \"Rahbari najot\" va \"Oila\" asarlarida ijtimoiy-axloqiy dasturga aylanadi: tarbiyalangan şaxs millat najotining şarti.",
  q:"Ikkala konsepsiyada ham kamolot jamiyatga xizmat bilan ölçanadi. Franklinda u individual va pragmatik, Fitratda ma'naviy va jamoaviy asosga ega.",
  savol:"\"Erkin şaxs\" va \"komil inson\" bir-birini töldiradimi yoki inkor etadimi?",
  rF:"img/franklin-printer.jpg", iF:"Yosh Franklin bosmaxonada. Ch.Mills rasmi, taxm. 1914",
  rZ:"img/buxoro-koshin.jpg", iZ:"Eski Buxoro koşinlari. S.Prokudin-Gorskiy surati, 1911",
  qoralama:{holat:"Qoralama · ilmiy rahbar tekşiruvida", video:"video/bekat-1-2.mp4", poster:"video/bekat-1-2.jpg", matn:"1.2",
   tezislar:["Amerika ma'rifatparvarligi dinga qarşi kuraş yölini tutmagan (H.F. Mey). Şu sababli Franklinning \"erkin şaxs\" modeli jadidlarning \"komil inson\" modeliga Yevropa modelidan yaqinroq: bu juftlikni qiyoslaşning ilmiy asosi.", "Franklin modeli: \"Avtobiografiya\"dagi axloqiy mukammallik loyihasi, 13 fazilat va kundalik öz-özini tekşiriş jadvali; fazilat inoyat emas, maşq va odat mahsuli.", "Franklin dinni inkor etmaydi, uni amaliy axloqqa aylantiradi: Xudoga eng maqbul xizmat insonlarga yaxşilik qiliş. Bağrikenglik dinlararo darajaga kötariladi (Konstantinopol muftiysi misoli).", "Şarq an'anasi: Ibn Arabiy, Azizuddin Nasafiy, Navoiy. Jadidlar \"komil inson\"ni xonaqohdan maktab, matbaa va jamoat maydoniga olib çiqdi (E. Jabborov).", "Fitrat modeli: şaxs kamoloti millat najotining şarti. \"Munozara\", \"Rahbari najot\", \"Oila\"; \"Sayha\"da Vatan sajdagoh, Ka'ba va qibla darajasiga kötariladi. Komil inson millat fidoyisi bilan qöşiladi.", "Yönaliş farqi: Franklinda \"pastdan yuqoriga\" (odatdan jamiyatga), Fitratda \"yuqoridan pastga\" (ilohiy haqiqat va millatdan şaxsga). Kamolot subyekti: individ yoki millat."]}},
 {raqam:"1.3", nom:"B. Franklin va A. Fitrat ijodida janrlar tipologiyasi hamda poetik tafakkur.",
  g:"Ğoyani yetkaziş usuli tanlangan janrning özida.",
  f:"Almanax, inşo, pamflet, maktub, avtobiografiya. Niqobli muallif usuli: Silence Dogood (1722), Poor Richard (1732–1758).",
  z:"Munozara (bahs), sayohatnoma (\"Hind sayyohi bayonoti\"), şe'riyat (\"Sayha\", 1911), drama, ilmiy asar (\"Adabiyot qoidalari\", 1926).",
  q:"Ikkalasida ham didaktik-publitsistik janrlar ustun va \"begona köz\" niqobi markaziy poetik vosita: öz jamiyatiga taşqaridan qaraş.",
  savol:"Nega ikki adib ham öz fikrini töqima muallif yoki çet ellik tilidan aytadi?",
  rF:"img/phila-high-street.jpg", iF:"Filadelfiya, High Street. W.Birch, 1800",
  rZ:"img/qiyomat-1935.jpg", iZ:"Fitratning \"Qiyomat\" asari, 1935-yilgi naşrdan sahifa",
  qoralama:{holat:"Qoralama · ilmiy rahbar tekşiruvida", video:"video/bekat-1-3.mp4", poster:"video/bekat-1-3.jpg", matn:"1.3",
   tezislar:["Janrlar nomiga köra emas, vazifasiga köra guruhlanadi. Uç mezon: roviy maqomi, didaktik strategiya, estetik vazifalar ierarxiyasi (D. Dyurishin metodologiyasi).", "Beşta umumiy tipologik guruh: niqobli roviy, dialogik, didaktik-axloqiy, satirik-allegorik siyosiy, avtobiografik-metaadabiy janrlar. Lirika faqat Fitratda yetakçi.", "Niqob: Franklinda \"gorizontal\" xalqona-hajviy niqob (Silence Dogood, Richard Saunders, Ota Avraam, Historicus); Fitratda senzuradan himoya qiluvçi \"nufuzli begona\" (yevropalik, hind sayyoh).", "Dialog: Franklinda öz-özini tanqid (\"Franklin va Podagra\", 1780); Fitratda ikki dunyoqaraş töqnaşuvi (\"Munozara\"), dalil islomning öz manbalaridan.", "Hududiy köçiriş: \"Prussiya qirolining farmoni\" (satira, mistifikatsiya) va \"Çin seviş\", \"Hind ixtilolçilari\" (fojiaviy-qahramonlik pafosi).", "Poetik tafakkur: Franklinda kitob va \"errata\" metaforasi, hayot tuzatib qayta naşr etiladigan matn; Fitratda söz \"Sayha\", millatni uyğotuvçi hayqiriq. Fors tilidan özbek tiliga ötiş milliy uyğoniş akti."]}},
 {raqam:"2.1", nom:"Franklinning “Avtobiografiya” va Fitratning “Munozara” asarlarida jaholatga qarşi kuraş hamda ilm-fan tarğiboti.",
  g:"Jaholatga qarşi kuraş ikki şaklda: şaxsiy namuna va oçiq bahs.",
  f:"\"Avtobiografiya\": mustaqil öqiş orqali özini tarbiyalaş, Junto tögaragi (1727), obuna kutubxonasi, elektr tajribalari. Ilm kundalik foyda bilan ölçanadi.",
  z:"\"Munozara\" (Istanbul, 1911): buxorolik mudarris va yevropalik örtasida yangi usul maktablari haqidagi bahs. Dunyoviy fanlarsiz millat taraqqiy etmasligi dalillar bilan isbotlanadi.",
  q:"Franklin ilmni hayotiy tajriba sifatida, Fitrat esa ikki dunyoqaraş töqnaşuvi sifatida körsatadi. Ikkalasida ham öquvçi xulosani özi çiqaradi.",
  savol:"Bugungi ta'lim islohotida \"Munozara\"dagi qaysi dalillar hali ham dolzarb?",
  rF:"img/franklin-elektr.jpg", iF:"Franklin çaqmoqdan elektr olmoqda. B.West rasmi, taxm. 1816",
  rZ:"img/buxoro-gavkushon.jpg", iZ:"Buxoro, Gavkuşon madrasasi peştoqi. S.Prokudin-Gorskiy, 1905–1915"},
 {raqam:"2.2", nom:"Jamiyatni modernizatsiya qiliş: Franklinning pragmatik falsafasi va Fitratning jadidçilik islohotlari qiyosi.",
  g:"Modernizatsiya: pastdan taşabbus yoki yuqoridan islohot.",
  f:"Amaliy loyihalar: öt öçiriş jamiyati (1736), Pensilvaniya kasalxonasi (1751), Filadelfiya akademiyasi (1751), poçta islohoti, çaqmoq qaytargiç.",
  z:"Buxoro Xalq Respublikasida maorif noziri: yangi maktablar, yoşlarni Germaniyaga öqişga yuboriş (1922), \"Çiğatoy gurungi\" (1918), til va atamalar islohoti.",
  q:"Franklinning islohotlari fuqarolik jamiyati taşabbusi, Fitratniki davlat va ma'rifat orqali yuqoridan özgariş. Muhit farqi usulni belgilaydi.",
  savol:"Islohotning qaysi yöli barqarorroq: jamoat taşabbusimi yoki davlat dasturimi?",
  rF:"img/phila-port.jpg", iF:"Filadelfiya şahri va porti. W.Birch, 1800",
  rZ:"img/buxoro-chorminor.jpg", iZ:"Buxoro köçasi, oldinda Çor Minor. S.Prokudin-Gorskiy, 1911"},
 {raqam:"2.3", nom:"Ikki ijodkor merosida diniy bağrikenglik, axloqiy poklaniş va milliy qadriyatlar sintezi.",
  g:"Din va ma'rifat qarama-qarşi emas.",
  f:"\"Avtobiografiya\"da Franklin istalgan voiz uçun oçiq bino qurilişini qöllab-quvvatlaganini yozadi: hatto Konstantinopol muftiysi ham u yerda minbar topişi mumkin edi.",
  z:"\"Hind sayyohi bayonoti\"da xurofot va aqidaparastlik tanqid qilinadi, islom ilm bilan uyğun körsatiladi. \"Oila\"da axloqiy poklaniş milliy qadriyatlar bilan boğlanadi.",
  q:"Ikkala adib ham dinni inkor etmaydi, balki uni axloq va bağrikenglik manbai sifatida talqin qiladi. Franklinda bu deizm, Fitratda islomni isloh qiliş orqali keladi.",
  savol:"Bağrikenglik ğoyasi ikki adibda qanday tarixiy ehtiyojdan tuğilgan?",
  rF:"img/poor-richard-1739.jpg", iF:"Franklinning \"Poor Richard\" almanaxi, 1739-yil sarlavha sahifasi",
  rZ:"img/buxoro-bahouddin.jpg", iZ:"Bahouddin Naqşband maqbarasi darvozasi. S.Prokudin-Gorskiy, 1911"},
 {raqam:"3.1", nom:"Franklin va Fitrat asarlarida milliy özlikni anglaş va hurlik ğoyasining badiiy evolyutsiyasi.",
  g:"Ma'rifiy ğoyadan hurlik ğoyasiga.",
  f:"\"Join, or Die\" karikaturasi (1754), Ştamp töğrisidagi qonunga qarşi kuraş (1765), Mustaqillik deklaratsiyasi (1776).",
  z:"\"Sayha\" (1911) şe'riy da'vatidan \"Çin seviş\" va \"Hind ixtilolçilari\" (1920) dramalariga, söng \"Abulfayzxon\" (1924) fojiasiga: islohotdan mustaqillik ğoyasiga.",
  q:"Ikkala adibda ham milliy özlik avval madaniy, keyin siyosiy şaklga kiradi. Franklin bu yölni davlat qurilişi bilan yakunlaydi, Fitrat esa uni sahnada fojia sifatida körsatadi.",
  savol:"Hurlik ğoyasi qaysi bosqiçda adabiyotdan siyosatga ötadi?",
  rF:"img/deklaratsiya-yozish.jpg", iF:"Franklin, Adams va Jefferson \"Mustaqillik deklaratsiyasi\" ustida. J.L.G.Ferris rasmi, 1900",
  rZ:"img/samarqand-ulugbek.jpg", iZ:"Samarqand, Registon: Mirzo Uluğbek madrasasi. S.Prokudin-Gorskiy, 1905–1915"},
 {raqam:"3.2", nom:"Siyosiy publisistika kuçi: Franklinning inşolari va Fitratning “Hind ixtilolçilari” dramasida vatanparvarlik pafosi.",
  g:"Bir imperiyaga qarşi ikki qalam.",
  f:"\"Rules by Which a Great Empire May Be Reduced to a Small One\" va \"An Edict by the King of Prussia\" (1773): Britaniya mustamlaka siyosatiga satira.",
  z:"\"Hind ixtilolçilari\": hind yoşlarining ingliz mustamlakaçiligiga qarşi kuraşi. Uzoq yurt niqobi ostida Turkiston ozodligi ğoyasi aytiladi.",
  q:"Ikkala adib ham Britaniya imperiyasi mustamlakaçiligini nişonga oladi. Franklin kulgi va kinoya, Fitrat qahramonlik pafosi va fojia orqali ta'sir qiladi.",
  savol:"Satira yoki pafos: qaysi biri öquvçini tezroq harakatga undaydi?",
  rF:"img/join-or-die.jpg", iF:"\"Join, or Die\" (\"Birlaş yoki halok böl\"). Franklin gazetasidagi karikatura, 1754",
  rZ:"img/buxoro-ark.jpg", iZ:"Eski Buxoro, amir saroyi (Ark) darvozasi. S.Prokudin-Gorskiy, 1905–1915"},
 {raqam:"3.3", nom:"Dunyoqaraşlar muştarakligi: Amerika maʼrifatparvarligi va Özbek milliy uyğoniş adabiyotining özaro öxşaş va farqli jihatlari.",
  g:"Öxşaşlik ta'sirdan emas, tarixiy vazifaning birligidan.",
  f:"Öxşaş: ma'rifat ozodlik şarti; niqob va didaktika; matbuot va maktab; mustamlakaçilikka qarşi ovoz.",
  z:"Farqli: Franklinda protestant pragmatizmi va ğalaba bilan tugagan inqilob; Fitratda islomiy-ma'naviy asos, amirlik va sovet tuzumi, 1938-yilgi qatağon.",
  q:"Ikki adib bir-birini bilmagan. Ularni öxşaş tarixiy bosqiç va adolatsiz hokimiyatga qarşi ma'rifat ğoyasi birlaştiradi. Bu V.Jirmunskiy ta'riflagan tipologik öxşaşlikning yorqin namunasi.",
  savol:"Bevosita ta'sir bölmasa, qiyosiy tadqiqot nimani isbotlaydi?",
  rF:"img/franklin-fransiya.jpg", iF:"Franklin Fransiya qirollik saroyida, 1778. XIX asr litografiyasi",
  rZ:"img/samarqand-shirdor.jpg", iZ:"Samarqand, Şerdor madrasasi hovlisi. S.Prokudin-Gorskiy, 1905–1915"}
],
umumiyXulosa:"Franklin va Fitrat ijodi ma'rifatparvarlik va milliy uyğoniş ğoyalarining turli madaniyatlarda öxşaş badiiy şakl topişini körsatadi. Ikkala adib uçun ham adabiyot jamiyatni özgartiriş vositasi: maktab, matbuot, niqob va satira orqali u öquvçini jaholatdan ozodlikka yetaklaydi. Tadqiqot natijalari qiyosiy adabiyotşunoslik, jadid adabiyoti va Amerika adabiyoti tarixi fanlarini öqitişda foydalaniş uçun möljallangan.",

/* ---------- 3. ADABIYOT VA SIYOSAT ----------
   Har bir juftlik: mavzu, Franklin asari, Fitrat asari, izoh. */
siyosat: [
 {m:"Ta'lim siyosatga aylanganda", f:"Proposals Relating to the Education of Youth in Pensilvania (1749)", z:"Munozara (1911)", t:"Maktab masalasi ikkalasida ham hokimiyat masalasi: kim öqitadi, nima öqitiladi, kim qaror qiladi."},
 {m:"Imperiyaga qarşi qalam", f:"An Edict by the King of Prussia (1773)", z:"Hind ixtilolçilari (1920)", t:"Ikkala asar ham Britaniya mustamlakaçiligini nişonga oladi: biri satira, biri vatanparvarlik dramasi."},
 {m:"Despotizm anatomiyasi", f:"Rules by Which a Great Empire May Be Reduced to a Small One (1773)", z:"Abulfayzxon (1924)", t:"Zulm öz-özini yemiradi: imperiya çetidan kiçrayadi, taxt qon bilan suğoriladi va qurib qoladi."}
],

/* ---------- 4. ĞOYALAR XARITASI ----------
   n = tugma nomi, f = Franklin, z = Fitrat, s = farq sababi. */
axes: [
{n:"Şaxs kamoloti",f:"\"Avtobiografiya\" va 13 fazilat: inson özini mehnat, tartib va maşq orqali yaratadi.",z:"\"Rahbari najot\" va \"Oila\": axloq va ma'rifat orqali şaxs va millat najoti.",s:"Protestant etikasi va pragmatizm — islomiy axloq va ma'naviy najot ğoyasi."},
{n:"Ta'lim islohoti",f:"Yoşlar ta'limi haqidagi taklif (1749), obuna kutubxonasi (1731), Junto tögaragi.",z:"\"Munozara\" (1911): yangi usul maktablarini himoya qiluvçi bahs.",s:"Fuqarolik jamiyati taşabbusi — amirlik va mustamlaka tösiqlari ostidagi islohot."},
{n:"Niqob poetikasi",f:"Silence Dogood, Poor Richard, Ota Avraam niqoblari.",z:"Buxorolik mudarris va yevropalik, hind sayyohi niqoblari.",s:"Satirik-xalqona niqob — öz jamiyatiga \"begona köz\" bilan qaraş."},
{n:"Satira va tanqid",f:"Polly Baker nutqi, imperiyaga qarşi satira (1773).",z:"\"Qiyomat\" hikoyasi, \"Hind sayyohi bayonoti\".",s:"Ma'rifat davri ratsionalizmi — jadid islohotçiligi."},
{n:"Milliy özlik",f:"Britaniya mustamlaka siyosatiga satira; amerika özligining şakllanişi.",z:"\"Hind ixtilolçilari\", \"Abulfayzxon\": mustaqillik va hokimiyat inqirozi.",s:"Ğalaba bilan tugagan inqilob — fojiali yakun topgan uyğoniş."},
{n:"Matbuot va ma'rifat",f:"The Pennsylvania Gazette (1729-yildan), Poor Richard almanaxi.",z:"Jadid matbuoti: \"Hurriyat\" gazetasi muharriri (1917).",s:"Bozorga asoslangan noşirlik — senzura şaroitidagi matbuot."}
],

/* ---------- 5. VAQT ÇIZIĞI ----------
   [yil, "F" yoki "Z", "voqea", "ğoyalar xaritasidagi öq nomi" yoki 0] */
ev: [
[1706,"F","Bostonda tuğildi",0],
[1722,"F","Silence Dogood maktublari","Niqob poetikasi"],
[1727,"F","Junto tögaragi","Ta'lim islohoti"],
[1729,"F","The Pennsylvania Gazette noşiri","Matbuot va ma'rifat"],
[1731,"F","Filadelfiya obuna kutubxonasi","Ta'lim islohoti"],
[1732,"F","Poor Richard's Almanack","Niqob poetikasi"],
[1749,"F","Yoşlar ta'limi haqida taklif","Ta'lim islohoti"],
[1754,"F","\"Join, or Die\" karikaturasi","Milliy özlik"],
[1771,"F","\"Avtobiografiya\" yozila boşlandi","Şaxs kamoloti"],
[1773,"F","Imperiyaga qarşi ikki pamflet","Satira va tanqid"],
[1776,"F","Mustaqillik deklaratsiyasini imzoladi","Milliy özlik"],
[1790,"F","Filadelfiyada vafot etdi",0],
[1886,"Z","Buxoroda tuğildi",0],
[1911,"Z","\"Munozara\", Istanbul","Ta'lim islohoti"],
[1911,"Z","\"Sayha\" şe'rlar töplami","Milliy özlik"],
[1912,"Z","\"Hind sayyohi bayonoti\"","Niqob poetikasi"],
[1915,"Z","\"Rahbari najot\"","Şaxs kamoloti"],
[1917,"Z","\"Hurriyat\" gazetasi muharriri","Matbuot va ma'rifat"],
[1920,"Z","\"Hind ixtilolçilari\"","Milliy özlik"],
[1923,"Z","\"Qiyomat\" hikoyasi","Satira va tanqid"],
[1924,"Z","\"Abulfayzxon\" dramasi","Milliy özlik"],
[1926,"Z","\"Adabiyot qoidalari\"","Ta'lim islohoti"],
[1938,"Z","Qatağon qurboni böldi",0]
],

/* ---------- 6. ADIBLAR ASARLARI ----------
   ["asar nomi", "yil", "niqob" | "satira" | "şaxs" | "drama" | "ilmiy" | "şe'r"] */
wf: [
  ["Silence Dogood maktublari","1722","niqob"],
  ["Poor Richard's Almanack","1732–1758","niqob"],
  ["The Way to Wealth","1758","niqob"],
  ["Rules by Which a Great Empire May Be Reduced to a Small One","1773","satira"],
  ["An Edict by the King of Prussia","1773","satira"],
  ["Avtobiografiya","1771–1790","şaxs"]
],
wz: [
  ["Munozara","1911","niqob"],
  ["Sayha","1911","şe'r"],
  ["Hind sayyohi bayonoti","1912","niqob"],
  ["Rahbari najot","1915","şaxs"],
  ["Hind ixtilolçilari","1920","drama"],
  ["Abulfayzxon","1924","drama"],
  ["Adabiyot qoidalari","1926","ilmiy"]
],

/* ---------- 7. "KIMNIKI?" ÖYINI ----------
   ["savol", "F" yoki "Z", "izoh"] */
qs: [
["16 yoşida beva ayol niqobi ostida satirik maktublar yozgan.","F","Silence Dogood maktublari, 1722-yil."],
["Buxorolik mudarris va yevropalik örtasida yangi usul maktablari haqida bahs yozgan.","Z","\"Munozara\", Istanbul, 1911-yil."],
["Hind yoşlarining ingliz mustamlakaçiligiga qarşi kuraşini drama qilgan.","Z","\"Hind ixtilolçilari\", 1920-yil."],
["Britaniya siyosatini Prussiya qiroli farmoni tilida masxara qilgan.","F","\"An Edict by the King of Prussia\", 1773-yil."],
["Öz jamiyatini çet ellik sayyoh közi bilan tanqid qilgan.","Z","\"Hind sayyohi bayonoti\", 1912-yil."],
["Hatto Konstantinopol muftiysi ham minbar topadigan oçiq bino qurilişini qöllagan.","F","\"Avtobiografiya\"da yozilgan."],
["Hokimiyat inqirozi va xiyonatni tarixiy dramada fojiaviy tasvirlagan.","Z","\"Abulfayzxon\", 1924-yil."],
["Fazilatlarni jadval asosida haftama-hafta maşq qilganini yozgan.","F","\"Avtobiografiya\"ning 2-qismi."],
["Buxoro yoşlarini öqiş uçun Germaniyaga yuborişda boş-qoş bölgan.","Z","Buxoro Xalq Respublikasi maorif noziri, 1922-yil."],
["Obunaga asoslangan kutubxona taşkil qilgan.","F","Library Company of Philadelphia, 1731-yil."]
],

/* ---------- 8. 13 FAZILAT ---------- */
vs: ["Mötadillik","Sukut","Tartib","Qat'iyat","Tejamkorlik","Mehnatsevarlik","Samimiyat","Adolat","Me'yor","Pokizalik","Xotirjamlik","Iffat","Kamtarlik"],

/* ---------- 9. "SAVOL BERING" QÖŞIMÇA JAVOBLAR ----------
   k = kalit sözlar, t = javob. Bekatlar va ğoyalar xaritasi avtomatik qöşiladi. */
savolJavob: [
{k:"franklin tarjimai hol",t:"Benjamin Franklin 1706-yilda Bostonda tuğilgan, 1790-yilda Filadelfiyada vafot etgan. Noşir, jurnalist, olim, diplomat; Mustaqillik deklaratsiyasi (1776) va AQŞ Konstitutsiyasini (1787) imzolaganlardan biri."},
{k:"fitrat tarjimai hol",t:"Abdurauf Fitrat 1886-yilda Buxoroda tuğilgan. 1909–1913-yillarda Istanbulda tahsil olgan. Buxoro Xalq Respublikasida maorif va xorijiya noziri bölgan. 1938-yilda qatağon qurboni bölgan."},
{k:"munozara",t:"\"Munozara\" (Istanbul, 1911) — buxorolik mudarris va yevropalik örtasidagi yangi usul maktablari haqidagi bahs. Ğoya ikki dunyoqaraş töqnaşuvi orqali isbotlanadi."},
{k:"hind ixtilolçilari drama",t:"\"Hind ixtilolçilari\" (1920) — hind yoşlarining ingliz mustamlakaçiligiga qarşi kuraşi haqidagi drama. Uzoq yurt niqobi ostida Turkiston ozodligi ğoyasi aytiladi."},
{k:"abulfayzxon drama",t:"\"Abulfayzxon\" (1924) — tarixiy fojia: hokimiyat inqirozi, zulm va xiyonat; ötmiş orqali zamonani tanqid."},
{k:"avtobiografiya fazilat",t:"Franklinning \"Avtobiografiya\"si 1771–1790-yillarda tört qismda yozilgan va tugallanmagan. 2-qismda 13 fazilatni jadval asosida maşq qiliş tasvirlanadi."},
{k:"tipologik qiyos metod kontakt ta'sir jirmunskiy remak",t:"Franklin va Fitrat örtasida bevosita aloqa hujjatlaştirilmagan. Şuning uçun asosiy usul tarixiy-tipologik qiyos: öxşaş ijtimoiy-madaniy bosqiçda öxşaş ğoyaviy-badiiy hodisalar paydo böladi (V.Jirmunskiy). H.Remak adabiyotni siyosat va tarix bilan qiyoslaşni ham qiyosiy adabiyotşunoslik vazifasi deb biladi."},
{k:"dolzarblik yangilik",t:"Dolzarblik: qatağon qurbonlari merosini örganiş (PQ-270, 2024) va Fitrat 140 yilligi. Yangilik: Franklin va Fitrat ilk bor alohida juftlik sifatida monografik planda qiyoslanadi."}
],

/* ---------- 10. ASOSIY ADABIYOTLAR ---------- */
refs: [
  "Жирмунский В.М. Сравнительное литературоведение: Восток и Запад. – Л.: Наука, 1979.",
  "Remak H. Comparative Literature, Its Definition and Function // Comparative Literature: Method and Perspective. – Carbondale, 1961.",
  "Isaacson W. Benjamin Franklin: An American Life. – New York: Simon & Schuster, 2003.",
  "Khalid A. The Politics of Muslim Cultural Reform: Jadidism in Central Asia. – Berkeley: University of California Press, 1998.",
  "Allworth E. Evading Reality: The Devices of 'Abdalrauf Fitrat. – Leiden: Brill, 2002.",
  "Qosimov B. Milliy uyğoniş: jasorat, ma'rifat, fidoyilik. – T.: Ma'naviyat, 2002.",
  "Rizayev Ş. Jadid dramasi. – T.: Şarq, 1997.",
  "Xudoyberdiyev J.L. Amerika ma'rifatçilik davri va özbek jadid adabiyotida adabiy-siyosiy masalalar talqini: PhD diss. avtoref. – T.: ÖzDJTU, 2025."
]

};
