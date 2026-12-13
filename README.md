# Evde Egzersiz Asistanı — Tanıtım Sitesi

Bu, Takım 3 projesi için GitHub Pages üzerinde yayınlanmaya hazır, statik ve mobil uyumlu tanıtım sitesi paketidir.

## Dosyalar
- `index.html`: Sayfanın tüm bölümleri ve metinleri
- `styles.css`: Duyarlı tasarım
- `script.js`: Mobil menü, bağlantıların ve video gömme alanının yapılandırılması
- `config.js`: Gerçek proje bağlantıları ve ölçüm verileri
- `assets/favicon.svg`: Site simgesi

## Yayınlamadan önce mutlaka tamamlayın
`config.js` dosyasına takımın gerçek bağlantılarını ekleyin:
- `appUrl`: EAS Hosting kalıcı web uygulaması
- `apkUrl`: EAS Build APK indirme bağlantısı
- `repoUrl`: `takim-3-egzersiz` GitHub deposu
- `youtubeUrl`: takım YouTube kanalı
- `introVideoId`: tanıtım videosunun 11 karakterlik YouTube kimliği
- `short1Url`, `short2Url`: iki Short bağlantısı

Gerçek ölçüm sonuçları `metrics` alanına girilmelidir. Sonuçlar yoksa boş bırakın. Sayfa sayı uydurmaz; “Veri eklenecek” gösterir.

## Gerçek ekran görüntülerini ekleme
`assets/` içine uygulamanın gerçek ekran görüntülerini ekleyin. Önerilenler:
- `ekran-1.png`: Ana sayfa
- `ekran-2.png`: Egzersizler / egzersiz detayı
- `ekran-3.png`: Programım / İlerleme / Sor

Şu an sayfadaki telefon çizimleri yalnızca yer tutucu tasarım örnekleridir; gerçek uygulama ekran görüntüsü değildir. Yayından önce gerçek görsellerle değiştirin.

## GitHub Pages yayınlama
1. GitHub'da `takim-3-site` deposunu açın.
2. Bu klasörün içindeki dosyaları depo kök dizinine yükleyin. `index.html` kök dizinde bulunmalıdır.
3. `config.js` dosyasındaki gerçek bağlantıları ve ölçüm sonuçlarını doldurun.
4. Depoda **Settings → Pages** bölümünü açın.
5. **Build and deployment → Deploy from a branch** seçin.
6. Branch: `main`, Folder: `/(root)` seçip Save'e basın.
7. Yayın adresi GitHub Pages ekranında görünür. İlk yayın birkaç dakika sürebilir.
8. Telefonda ve bilgisayarda tüm bölümleri ve bağlantıları test edin.

> GitHub hesabına erişim ve depo bilgisi olmadan bu paket buradan GitHub'a yüklenemez veya yayınlanamaz. Yayınlama için depo sahibinin yukarıdaki adımları uygulaması gerekir.

## Sağlık ve gizlilik
Uygulama tanı koymaz ve tedavi önermez. Ağrı artarsa egzersizi bırakıp fizyoterapiste danışma; göğüs ağrısı, nefes darlığı veya bayılma gibi acil belirtilerde 112'yi arama uyarısı sayfada yer alır. Gerçek hasta/öğrenci verisi veya kişisel sağlık bilgisi eklemeyin; yalnızca sentetik veri kullanın.

## Takım bilgisi
İçerik, Takım 3 Kılavuzu'ndaki rol ve görev tanımlarına göre hazırlanmıştır. Yayına almadan önce takım üyelerinin adlarını ve rol dağılımını ekipçe doğrulayın.
