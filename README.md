## Demo
https://beriltatli.github.io/dil-mufredati/
# Dil Müfredatı

İngilizce (A1–C2) ve Almanca (A1–B1) için kendi kendime çalışırken kullandığım
tek sayfalık bir müfredat. Zamanlar, dil bilgisi konuları, akademik ve mühendislik
kelime setleri ve seviye geçişleri için gün gün işaretlenebilir çalışma planları var.

## Kullanım

`index.html` dosyasını herhangi bir tarayıcıda açman yeterli. Kurulum ya da build
adımı yok — düz HTML/CSS/JS.

İşaretlediğin kutucuklar ve ilerleme çubukları taşıyıcının `localStorage`'ında
saklanır — sayfa yenilense de kaybolmaz, sadece o cihaza/tarayıcıya özeldir ve
hiçbir sunucuya gönderilmez. Footer'daki "İlerlemeyi Sıfırla" ile temizlenebilir.

## Yapı

```
index.html        sekmeler, notlar ve ilerleme çubuklarının iskeleti
css/style.css     tüm stiller
js/data.js        müfredat içeriği (kelime listeleri, konular, planlar)
js/app.js         render, ilerleme takibi ve sekme geçişleri
```

İçeriği değiştirmek için `js/data.js` içindeki ilgili diziyi düzenlemen yeterli;
arayüz kodu (`js/app.js`) onu otomatik olarak basar.

## GitHub Pages ile yayınlama

1. Repoyu GitHub'a yükle.
2. Settings → Pages → Branch olarak `main` / `root` seç.
3. Birkaç dakika içinde `https://<kullanıcı-adın>.github.io/<repo-adı>/` adresinden açılır.
