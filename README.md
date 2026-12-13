# Evde Egzersiz Asistanı — Tanıtım Sitesi

Takım 3 projesinin mobil uyumlu tanıtım sitesi. Site, GitHub Pages üzerinde yayınlanacak şekilde hazırlanmıştır.

## Dosyalar
- `index.html`: Tanıtım sayfası
- `styles.css`: Duyarlı tasarım
- `script.js`: Mobil menü, proje bağlantıları, Shorts bağlantıları ve video alanı
- `config.js`: Yayın bağlantıları ve doğrulanmış ölçüm verileri
- `assets/favicon.svg`: Site simgesi
- `.github/workflows/pages.yml`: GitHub Pages otomatik yayın iş akışı

## Bağlantılar
İki YouTube Shorts bağlantısı sayfaya eklenmiştir. Kaynak kod kartı bu depoya yönlenir.

Canlı uygulama ve Android APK adresleri henüz sağlanmadığından bu kartlar açıkça “Henüz yayınlanmadı” olarak gösterilir. Gerçek adresler hazır olduğunda `config.js` içindeki `appUrl` ve `apkUrl` alanlarını doldurun. YouTube kanalınız ve tanıtım videonuz varsa `youtubeUrl` ve `introVideoId` alanlarını ekleyin.

Ölçüm sonuçları doğrulanmadan boş bırakılmalıdır; sayfa sonuç veya başarı oranı uydurmaz.

## GitHub Pages
`main` dalına her gönderim yapıldığında `.github/workflows/pages.yml` iş akışı siteyi otomatik yayınlamayı dener. İlk yayın için GitHub deposunda **Settings → Pages → Build and deployment → Source** alanının **GitHub Actions** olduğundan emin olun. İş akışı çalışmasını **Actions → Deploy GitHub Pages** bölümünden izleyebilirsiniz.

Yayın adresi: https://nizarhansu0.github.io/ders/

## Ekran görüntüleri
Telefon çizimleri yer tutucu tasarım örnekleridir; gerçek uygulama ekran görüntüsü değildir. Gerçek ekran görüntüleri sağlandığında eklenmelidir.

## Sağlık ve gizlilik
Bu proje tanı koymaz ve tedavi önermez. Ağrı artarsa egzersizi bırakıp fizyoterapiste danışın; göğüs ağrısı, nefes darlığı veya bayılma gibi acil belirtilerde 112'yi arayın. Gerçek hasta veya kişisel sağlık verisi eklemeyin; yalnızca sentetik veri kullanın.
