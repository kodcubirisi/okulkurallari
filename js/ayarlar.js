/* ÖĞRETMEN AYARLARI: bu dosyayı düzenleyip kaydetmeniz yeterli. */
const AYAR = {
  okulAdi: "Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokulu",
  soruSayisi: 10,   // Yarıştaki soru sayısı (iki takımda çift sayı önerilir)
  soruSuresi: 20    // Soru başına saniye
};
/* Üçüncü bilgi isteğe bağlıdır: o kuralı anlatan hikâyenin kodu (Kurallar bölümündeki U, K, O numarası). */
/* Okulunuzun kendi kuralları. Bunlar ÖRNEKTİR; okul idaresinin belirlediği kurallarla değiştirin. */
const OKUL_KURALLARI = [
  ["Derse zamanında gir", "Zil çaldığında sınıfta, sıranda ve ders araçların hazır ol.", "U1"],
  ["Koridorda yürü", "Koşmak ve merdivenden atlamak seni de arkadaşını da yaralayabilir."],
  ["Söz alarak konuş", "Parmağını kaldır, arkadaşının sözünü kesme.", "K2"],
  ["Okulu temiz tut", "Çöpünü kutuya at, sıranı ve dolabını bulduğun gibi bırak.", "U6"],
  ["Telefon kuralına uy", "Telefon ve akıllı saat için okul idaresinin belirlediği yolu izle.", "K8"],
  ["Eşyaya sahip çık", "Tahta, bilgisayar ve laboratuvar araçlarını öğretmeninin izniyle kullan.", "K12"],
  ["Sıraya gir", "Kantinde, lavaboda ve kapıda sıranı bekle.", "U7"],
  ["Okuldan izinsiz ayrılma", "Çıkman gerekiyorsa önce nöbetçi öğretmene veya idareye haber ver."],
  ["Sorunu büyüğe anlat", "Zorbalık, tehlike ya da kavga görürsen hemen bir öğretmene söyle.", "O12"]
];
