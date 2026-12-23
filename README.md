# Geri Sar

Ortaokul öğrencileri (5-8. sınıf) için okul kuralları ve yaptırım gerektiren davranışlar uygulaması. Telefon, tablet, bilgisayar ve akıllı tahtada; yatay ve dikey ekranda çalışır.

## Bölümler
- **Okul:** 8 mekân, 16 olay. Öğrenci karar verir, sonucunu görür, yanlışsa zamanı geri sarar.
- **Kurallar:** Madde 55'teki 42 davranışın her biri için üç karelik animasyonlu hikâye (durum, ne oldu, doğrusu), arama ve süzme.
- **Süreç:** Sözlü uyarmadan kurul kararına kadar adımlar, öğrenci ve veli hakları.
- **Yarış:** Tek kişilik veya iki takımlı.
- **Söz belgem:** PDF olarak kaydedilir, WhatsApp ve diğer uygulamalarla paylaşılır, yazdırılır.

## Sesli anlatım (Ahenk)
Metinler Ahenk Cep ile önceden seslendirildi ve `ses/` klasörüne konuldu. Model indirilmez, internet gerekmez. Üstteki ses düğmesinde ses düzeyi, sesi kapatma, otomatik okuma ve oyun efektleri bulunur. Metinlerin yanındaki hoparlörler tek tek okur. Okuma sırasında alttaki çubuktan duraklatılır, kaldığı yerden sürdürülür veya bitirilir.

Bir metni değiştirirseniz o metnin Ahenk kaydı eşleşmez ve cihazın kendi Türkçe sesiyle okunur.

## GitHub Pages'te yayınlama
1. Yeni bir depo açın, bu klasörün **içindekilerin hepsini** (`ses` klasörü dahil) sürükleyip yükleyin.
2. Settings > Pages > Branch: `main`, klasör: `/ (root)` > Save.

İnternetsiz kullanım için `index.html` dosyasına çift tıklamanız yeterli (yazı tipi yedeğe döner).

## Düzenleme
- `js/ayarlar.js`: okul adı, soru sayısı, süre ve **okulunuzun kendi kuralları** (gelen liste örnektir)
- `js/veri.js`: yönetmelik maddeleri, yarış soruları
- `js/belge.js`: söz belgesinin çizimi ve PDF
- `js/hikayeler.js`: 42 mini hikâye
- `js/sahneler.js`: Okul bölümündeki olaylar

## Gizlilik
Ad ve sınıf uygulamada saklanmaz; yalnızca öğrencinin kendi kaydettiği veya paylaştığı PDF içinde yer alır. Yalnızca çözülen olaylar ve ses tercihi o tarayıcıda tutulur.

## Kaynak ve atıf
- MEB Okul Öncesi Eğitim ve İlköğretim Kurumları Yönetmeliği, Madde 54-62 ve 65 (28.07.2026 tarihli ve 33323 sayılı Resmî Gazete değişikliği dahil). Metinler sadeleştirilmiştir, hikâyeler kurgudur; resmî işlemlerde yönetmelik metni esastır.
- Ses: Ahenk (https://github.com/ozguradmin/ahenk-turkish-tts), CC BY 4.0. Kayıtların perdesi karakterlere göre değiştirilmiştir. Yapay zekâ ile üretilmiş sestir. Ahenk'in eğitim verisi: Alania Turkish Synthetic Speech ve Alania Turkish Domain Text, PatientDesk AI (CC BY 4.0).
