<div align="center">

# 📚 Dil Müfredatı

**İngilizce (A1–C2) ve Almanca (A1–B1) için gün gün işaretlenebilir, tek sayfalık bir çalışma müfredatı.**

![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Build](https://img.shields.io/badge/build-gerekmiyor-2ea44f)
![Depolama](https://img.shields.io/badge/ilerleme-localStorage-6f42c1)

**▶ Canlı demo: [beriltatli.github.io/dil-mufredati](https://beriltatli.github.io/dil-mufredati/)**

<a href="https://beriltatli.github.io/dil-mufredati/"><img src="docs/screenshot.png" alt="Dil Müfredatı ana ekranı: seviye sekmeleri ve temel kelime tablosu" width="820"></a>

</div>

---

İngilizce (A1–C2) ve Almanca (A1–B1) için kendi kendime çalışırken kullandığım
tek sayfalık bir müfredat. Zamanlar, dil bilgisi konuları, akademik ve mühendislik
kelime setleri ve seviye geçişleri için gün gün işaretlenebilir çalışma planları var.

## ✨ Neler var?

| Bölüm | İçerik |
|---|---|
| 🔤 **Temel** | Temel kelime bankası ve düzensiz fiiller (V1 · V2 · V3) |
| ⏰ **Zamanlar** · 📖 **Dil Bilgisi** | Gün gün konu, kural, örnek cümle ve kelime listeleri |
| 🎓 **Akademik** · ⚙️ **Mühendislik** | Akademik ve teknik İngilizce kelime setleri |
| 🚀 **Seviye geçişleri** | İngilizce A1→C2 ve Almanca A1→C2 için işaretlenebilir planlar |
| 💬 **Dil Asistanı** | Sitedeki tüm kelime ve konularda arama; çeviri için ücretsiz MyMemory API'si |
| 📊 **İlerleme** | Her bölüm için ilerleme çubukları; işaretler tarayıcıda saklanır |

```mermaid
flowchart LR
    D["js/data.js<br/>kelimeler · konular · planlar"] --> A["js/app.js<br/>sekmeler · tablolar · ilerleme"]
    D --> S["js/assistant.js<br/>arama indeksi · çeviri"]
    A --> L[("localStorage<br/>işaretli kutular")]
    A --> UI["index.html"]
    S --> UI
```

## 🚀 Kullanım

`index.html` dosyasını herhangi bir tarayıcıda açman yeterli. Kurulum ya da build
adımı yok — düz HTML/CSS/JS.

İşaretlediğin kutucuklar ve ilerleme çubukları tarayıcının `localStorage`'ında
saklanır — sayfa yenilense de kaybolmaz, sadece o cihaza/tarayıcıya özeldir ve
hiçbir sunucuya gönderilmez. Footer'daki "İlerlemeyi Sıfırla" ile temizlenebilir.

> [!NOTE]
> Dil Asistanı'ndaki arama tamamen sayfanın içinde çalışır. Yalnızca çeviri özelliği,
> yazdığın metni [MyMemory](https://mymemory.translated.net/) çeviri servisine gönderir.

## 🗂️ Yapı

```
index.html        sekmeler, notlar ve ilerleme çubuklarının iskeleti
css/style.css     tüm stiller
js/data.js        müfredat içeriği (kelime listeleri, konular, planlar)
js/app.js         render, ilerleme takibi ve sekme geçişleri
js/assistant.js   arama kutusu ve çeviri
```

İçeriği değiştirmek için `js/data.js` içindeki ilgili diziyi düzenlemen yeterli;
arayüz kodu (`js/app.js`) onu otomatik olarak basar.

## 🌐 GitHub Pages ile yayınlama

1. Repoyu GitHub'a yükle.
2. Settings → Pages → Branch olarak `main` / `root` seç.
3. Birkaç dakika içinde `https://<kullanıcı-adın>.github.io/<repo-adı>/` adresinden açılır.
