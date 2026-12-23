/* Kaynak: MEB Okul Öncesi Eğitim ve İlköğretim Kurumları Yönetmeliği, Madde 55.
   28.07.2026 tarihli ve 33323 sayılı Resmî Gazete değişikliği dahildir.
   Biçim: [alt bent no, davranış (sade dille), doğrusu, yatılı okula özel mi] */
const DUZEY = {
  U: { ad: "Uyarma", bent: "a", acik: "Konuşarak ve bilinçlenerek düzelebilecek davranışlar." },
  K: { ad: "Kınama", bent: "b", acik: "Okul yönetimi, davranışın tekrarlanmaması gerektiğini yazılı olarak bildirir." },
  O: { ad: "Okul değiştirme", bent: "c", acik: "Öğrenci, öğrenimine başka bir okulda devam etmek üzere nakledilir." }
};
const KURAL = {
  U: [
    [1, "Derse ve etkinliklere geç kalmak, geçerli bir neden yokken bunu tekrarlamak", "Zil çalmadan sınıfında ol. Geciktiysen nedenini söyle."],
    [2, "Özürsüz devamsızlığı belgelememek, alışkanlık hâline getirmek veya izin süresini özürsüz uzatmak", "Gelemeyeceğin günü velin okula bildirsin, raporunu zamanında getir."],
    [3, "Dolabı amacı dışında kullanmak, içinde yasak malzeme bulundurmak, haber vermeden başkasına devretmek", "Dolabını yalnızca kendi okul eşyaların için kullan.", 1],
    [4, "Okula yönetimin yasakladığı malzemeyi getirmek ve kullanmak", "Emin olmadığın bir eşyayı getirmeden önce öğretmenine sor."],
    [5, "Yalan söylemek", "Hatanı söylemek, onu saklamaktan daha kolay düzelir."],
    [6, "Duvarları, sıraları ve okul çevresini kirletmek", "Çizmek istiyorsan defterin ve resim dersi seni bekliyor."],
    [7, "Görgü kurallarına uymamak", "Selam ver, teşekkür et, sıranı bekle, özür dile."],
    [8, "Kütüphane ve laboratuvardan alınan kitap, araç ve gereci zamanında teslim etmemek veya geri vermemek", "Teslim tarihini not et. Yetişmeyecekse süreyi uzattır."],
    [10, "Kılık ve kıyafetle ilgili kurallara uymamak", "Akşamdan hazırlan. Bir engelin varsa öğretmenine anlat."]
  ],
  K: [
    [1, "Yöneticilere, öğretmenlere, görevlilere ve arkadaşlarına kaba ve saygısız davranmak", "Kızgınken bile kişiye değil soruna odaklan."],
    [2, "Kuralları ve ders ortamını bozmak, ders ve etkinliklerin yapılmasını engellemek", "Söz al. Sıkıldıysan bunu teneffüste öğretmeninle konuş."],
    [3, "Okul yönetimini yanlış bilgilendirmek, yalan söylemeyi alışkanlık hâline getirmek", "Bildiğini olduğu gibi anlat. Bilmiyorsan bilmiyorum de."],
    [4, "Okuldayken törene özürsüz katılmamak, törende uygun olmayan davranışlarda bulunmak", "Yerini al, sessizce dinle. Rahatsızsan öğretmenine haber ver."],
    [5, "Okulda ya da okul dışında sigara içmek", "Teklif edilirse hayır de, oradan uzaklaş, güvendiğin bir büyüğe söyle."],
    [6, "Resmî evrakta değişiklik yapmak", "Karne, izin kâğıdı ve raporda yanlış varsa düzeltmeyi okuldan iste."],
    [7, "Okulda kavga etmek", "Geri çekil, sakinleş, nöbetçi öğretmeni çağır."],
    [8, "Sınıfta cep telefonu kullanmak", "Telefonunu okulun belirlediği yere bırak. Acil durumda öğretmenine söyle."],
    [9, "Başkasının malını haberi olmadan almak", "Önce izin iste. Bulduğun eşyayı öğretmene teslim et."],
    [10, "Okulun ya da arkadaşlarının eşyasına kasıtlı olarak zarar vermek", "Öfkeni eşyadan çıkarma. Kazayla bozduysan hemen haber ver."],
    [11, "Kılık ve kıyafet kurallarına uymamakta ısrar etmek", "İlk hatırlatmada düzelt. Zorlanıyorsan yardım iste."],
    [12, "Okulun mekân ve malzemesini izinsiz ve eğitim amacı dışında kullanmak", "Spor salonu ve laboratuvar için önce izin al."],
    [13, "Okulu izinsiz terk etmek ve gece dışarıda kalmak", "Çıkman gerekiyorsa nöbetçi öğretmenden izin al.", 1],
    [14, "Sınavda kopya çekmek veya kopya vermek", "Bilmediğin soruyu boş bırak, sınavdan sonra öğren."],
    [15, "Başka öğrencilerin sosyal ve duygusal gelişimini, arkadaşlıklarını olumsuz etkileyen davranışları alışkanlık hâline getirmek", "Dışlama, lakap takma. Yalnız kalanı yanına çağır."],
    [16, "Bilişim araçlarını okul yönetiminin belirlediği kurallara aykırı kullanmak", "Tablet, akıllı saat ve bilgisayarı yalnızca izin verilen zamanda ve amaçla kullan.", 0, "2026"]
  ],
  O: [
    [1, "Millî, demokratik, laik, sosyal hukuk devleti niteliklerine aykırı davranışlarda bulunmak veya başkalarını buna zorlamak", "Ortak değerlere ve herkesin haklarına saygı göster."],
    [2, "Sarkıntılık, hakaret, iftira, tehdit ve taciz etmek veya başkalarını buna kışkırtmak", "Sınırlara saygı duy. Başına gelirse hemen bir yetişkine anlat."],
    [3, "Okula yaralayıcı ya da öldürücü alet getirmek veya bulundurmak", "Böyle bir şey görürsen dokunma, hemen öğretmene haber ver."],
    [4, "Okulda ve çevresinde kasıtlı olarak yangın çıkarmak", "Çakmak ve kibritle oynama. Duman görürsen haber ver."],
    [5, "Okulun mekân ve malzemesini izinsiz ve amaç dışı kullanmayı alışkanlık hâline getirmek", "Uyarıldıysan tekrarlama. Bir etkinlik fikrin varsa izin iste."],
    [6, "Siyasi parti veya sendika propagandası yapmak, bunlarla ilgili eylemlere katılmak", "Okul herkesindir. Farklı görüşlere saygıyla yaklaş."],
    [7, "Kişi veya kuruluşlar adına izinsiz para ya da yardım toplamak", "Yardım kampanyası fikrini öğretmenine götür, okul izniyle yapılsın."],
    [8, "İnsanları dil, ırk, cinsiyet, siyasi düşünce ve inançlarına göre ayırmak, kınamak, kötülemek", "Farklılıklara merakla ve saygıyla yaklaş."],
    [9, "Başkasının malına zarar vermeyi veya haberi olmadan almayı alışkanlık hâline getirmek", "Bir kez yaptıysan geri ver, özür dile ve orada bırak."],
    [10, "Okulun bina, donanım ve mallarını kasıtlı olarak tahrip etmeyi alışkanlık hâline getirmek", "Okulun eşyası sıradaki öğrenciye de lazım. Koru."],
    [11, "Okula, derse, sınava girilmesini veya bunların sağlıklı yapılmasını engellemek", "İtirazını dersi durdurarak değil, konuşarak anlat."],
    [12, "Personele ve arkadaşlarına şiddet uygulamak, saldırmak, bunları düzenlemek veya kışkırtmak", "Elini değil sözünü kullan. İzleme, çekme, yardım çağır."],
    [13, "Gece izinsiz dışarıda kalmayı alışkanlık hâline getirmek", "Her çıkış için izin al ve saatinde dön.", 1],
    [14, "Okulla ilişiği olmayan kişileri okulda barındırmak", "Misafirin varsa danışmaya yönlendir."],
    [15, "Kendi yerine başkasını sınava sokmak, başkasının yerine sınava girmek", "Sınava kendin gir. Zorlanıyorsan yardım iste."],
    [16, "Alkol veya bağımlılık yapan madde kullanmak, başkalarını buna teşvik etmek", "Hayır de, uzaklaş, güvendiğin bir yetişkine anlat."],
    [18, "Personelin veya öğrencilerin ses ve görüntüsünü kişilik haklarını ihlal edecek şekilde kaydetmek veya yayımlamak", "Çekmeden önce izin iste. Seni üzen bir görüntü varsa bir yetişkine göster."]
  ]
};
/* Yarış: [durum, cevap (N = yaptırım gerektirmez), bent] */
const YARIS = [
  ["Derste telefonundan mesajlarına bakmak", "K", 8], ["Matematik sınavında arkadaşına cevapları göstermek", "K", 14],
  ["Sıranın üstüne kalemle isim yazmak", "U", 6], ["Kütüphane kitabını haftalarca geri getirmemek", "U", 8],
  ["Arkadaşının gizlice çekilmiş utandırıcı videosunu paylaşmak", "O", 18], ["Okula çakı getirmek", "O", 3],
  ["Koridorda yumruklaşarak kavga etmek", "K", 7], ["Nedensiz yere her gün ilk derse geç gelmek", "U", 1],
  ["Yerde bulduğun cüzdanı nöbetçi öğretmene vermek", "N"], ["İzin kâğıdındaki tarihi kalemle değiştirmek", "K", 6],
  ["Zorbalık gördüğünde öğretmene haber vermek", "N"], ["Başkasının yerine sınava girmek", "O", 15],
  ["Arkadaşını mesajla tehdit etmek", "O", 2], ["Arkadaşının kulaklığını ona haber vermeden almak", "K", 9],
  ["Kantin sırasında herkesi itip öne geçmek", "U", 7], ["Okuldayken özürsüz olarak törene katılmamak", "K", 4],
  ["Bilmediğin soruyu sınavda boş bırakmak", "N"], ["Bir öğrenciyi her gün oyundan dışlayıp ona lakap takmak", "K", 15],
  ["Okulda isteyerek yangın çıkarmak", "O", 4], ["Bir öğrenciyi inancı yüzünden kötülemek", "O", 8],
  ["Tableti derste kural dışı bir oyun için kullanmak", "K", 16], ["Kazayla kırdığın camı kendin haber vermek", "N"],
  ["Ödevi yapmadığın hâlde evde unuttum demek", "U", 5], ["Öfkelenip arkadaşının çantasını bilerek yırtmak", "K", 10],
  ["Okulda izinsiz para toplamak", "O", 7], ["Arkadaşlarını birini dövmeye kışkırtmak", "O", 12],
  ["Öğretmenine kaba sözler söylemek", "K", 1], ["Yönetimin yasakladığı lazeri okula getirip kullanmak", "U", 4],
  ["Fotoğrafını çekmeden önce arkadaşından izin istemek", "N"], ["Dersi sürekli bağırarak bölmek", "K", 2]
];
const SUREC = [
  ["Sözlü uyarma", "Öğretmenin seninle konuşur. Sorunu ve senden bekleneni anlatır, davranış sürerse ne olacağını söyler."],
  ["Öğrenci sözleşmesi", "Davranış sürerse öğretmeninle yeniden görüşürsün. Değiştireceğin davranışı yazdığın bir sözleşme imzalarsın."],
  ["Veli görüşmesi", "Yine sürerse velin okula çağrılır. Görüşmeye bir okul yöneticisi, varsa rehber öğretmen de katılır."],
  ["Değerlendirme kurulu", "Hâlâ sürüyorsa dosya kurula gider. Kurulda bir müdür yardımcısı, üç öğretmen ve bir veli temsilcisi bulunur."],
  ["Karar", "Uyarma ve kınama okul müdürünün, okul değiştirme ise ilçe kurulunun onayıyla kesinleşir."]
];
const BILGI = [
  ["Aynı yıl tekrar edersen", "Aynı olumsuz davranış aynı eğitim öğretim yılında tekrarlanırsa bir üst yaptırım uygulanır."],
  ["Kurul seni bir bütün olarak değerlendirir", "Olayın nasıl olduğuna, yaşına, genel hâline ve derslerine bakar. Bir alt yaptırım da verebilir."],
  ["Seni dinlerler", "Olayı yaşayan ve gören öğrencilerin ifadesi rehber öğretmen eşliğinde alınır ve tutanağa yazılır."],
  ["Velin itiraz edebilir", "Karar bildirildikten sonra 5 iş günü içinde okul müdürlüğüne başvurulur. İtiraz sonuçlanana kadar yaptırım uygulanmaz."],
  ["Yaptırım silinebilir", "Davranışı tekrarlamaz ve olumlu davranırsan kurul dönem sonunda yaptırımı kaldırabilir. Kayıt e-Okul'dan çıkarılır."],
  ["Zararı aile öder", "Okula veya başka öğrencinin eşyasına verilen zarar, öğrencinin velisinden istenir."]
];
const SOZLER = ["Derslere zamanında gireceğim", "Kızdığımda önce duracağım", "İzinsiz fotoğraf ve video çekmeyeceğim", "Kimseyi dışlamayacağım", "Hatamı saklamadan söyleyeceğim", "Okulun eşyasını koruyacağım", "Telefon kuralına uyacağım", "Zorbalık görürsem haber vereceğim"];
