# MTA Atölye Malzeme Takip Sistemi

BLM2537 Ağ Tabanlı Programlamaya Giriş dersi dönem projesi (2026–2027 Güz).

Milli Teknoloji Atölyesi'ndeki malzemelerin listelendiği, öğrencilerin malzeme talebi oluşturduğu ve koordinatörün talepleri onaylayıp teslim ettiği bir web sitesi.

- **Öğrenci:** Ahmet Yiğit Özçelik
- **Öğrenci No:** 25290233
- **GitHub:** [yigitozc](https://github.com/yigitozc)
- **Haftalık videolar:** [Google Drive klasörü](https://drive.google.com/drive/folders/18txYx89BXjT1UG1RaxmbDtq1OxMAdGA3?usp=sharing)
- **Canlı site:** https://yigitozc.github.io/mta-atolye-takip/

## Kullanıcılar

| Rol | Menüde gördüğü sayfalar | Yapabildikleri |
|---|---|---|
| Misafir | Ana Sayfa, Katalog, Giriş Yap | Kataloğa bakar, kayıt olur, giriş yapar. |
| Öğrenci | Ana Sayfa, Katalog, Talep Oluştur, Talepler | Ürünleri talebe ekler, talep gönderir, kendi taleplerini izler, bekleyen talebini iptal eder. |
| Yönetici (koordinatör) | Ana Sayfa, Katalog, Talepler, Ürün Yönetimi | Talepleri onaylar, reddeder, teslim eder, siler; ürün ekler, düzenler, siler. |

## Sayfalar ve özellikler

| Sayfa | Dosya | Özellikler |
|---|---|---|
| Ana sayfa | `index.html` | Tanıtım, otomatik değişen slayt (önceki/sonraki/durdur), özellik kartları, nasıl çalışır adımları, çalışma saatleri tablosu. |
| Giriş / Kayıt | `giris.html` | Öğrenci girişi, yönetici girişi ve öğrenci kayıt formu; JavaScript ile doğrulama (8 haneli öğrenci no, e-posta, şifre en az 6 karakter, şifre tekrarı). |
| Ürün kataloğu | `katalog.html` | Ad ve koda göre arama, kategori filtresi, ürün kartları, ürün detay penceresi, talebe ekleme (stok sınırıyla), kamera ile etiket arama. |
| Talep oluştur | `talep.html` | Seçilen ürünler tablosu, adet değiştirme (1 ile stok arası), ürün çıkarma, kullanım amacı ve tarih doğrulaması, talebin `T-001` gibi numarayla kaydı. |
| Talepler | `talepler.html` | Talep tablosu, durum filtresi; yönetici için onayla / reddet / teslim edildi / sil, öğrenci için iptal et. Teslimde stok azalır. |
| Ürün yönetimi | `urun-yonetimi.html` | Ürün ekleme, listeleme, düzenleme ve silme; talepte kullanılan ürünün silinmesi engellenir. |

Her sayfada: ortak menü, role göre değişen menü, açık/koyu tema düğmesi, “İçeriğe geç” bağlantısı ve telefon için açılır menü.

## Teknolojiler

- HTML, CSS, JavaScript (çerçeve veya kütüphane kullanılmadı)
- Veri saklama: tarayıcıda `localStorage`
- Kamera: tarayıcının kendi kamera erişimi (`getUserMedia`)
- Sunucu, veritabanı veya harici API kullanılmaz.

## Nasıl açılır?

**Canlı site:** https://yigitozc.github.io/mta-atolye-takip/ adresinden kurulum yapmadan açılabilir.

**Bilgisayarda:**

1. Depoyu indir:
   ```bash
   git clone https://github.com/yigitozc/mta-atolye-takip.git
   ```
2. Klasörü **VS Code** ile aç.
3. **Live Server** eklentisini kur (Extensions → "Live Server").
4. `index.html` dosyasına sağ tıkla → **Open with Live Server**.
5. Site tarayıcıda `http://127.0.0.1:5500/index.html` adresinde açılır.

Kamera ile etiket arama yalnız güvenli adreslerde çalışır: canlı sitede (`https`) ve Live Server'da (`127.0.0.1`) çalışır, dosyaya çift tıklayarak açınca çalışmaz.

## Nasıl denenir?

1. **Giriş Yap** sayfasındaki kayıt formuyla bir öğrenci hesabı oluştur (8 haneli öğrenci numarası).
2. **Katalog**'da bir ürünü görüntüle ve **Talebe ekle**'ye bas.
3. **Talep Oluştur**'da adetleri ayarla, kullanım amacını ve tarihi yazıp talebi gönder.
4. Menüden çıkış yap ve yönetici hesabıyla gir: kullanıcı adı `koordinator`, şifre `atolye2026`. Bu, sitenin denenebilmesi için herkese açık bir deneme hesabıdır; gerçek bir şifre değildir.
5. **Talepler**'de talebi onayla, sonra **Teslim edildi** olarak işaretle; **Ürün Yönetimi**'nde stoğun azaldığını gör.

Bütün verileri sıfırlamak için tarayıcıda F12 → Console'a `localStorage.clear()` yazıp sayfayı yenile.

## Tarayıcıda saklanan veriler (localStorage)

| Kayıt | İçeriği |
|---|---|
| `urunler` | Ürün listesi (ilk açılışta 8 örnek ürün yazılır). |
| `kullanicilar` | Kayıtlı öğrenciler. |
| `oturum` | Giriş yapan kişi (ad, rol, kimlik). Çıkışta silinir. |
| `talepTaslagi` | Henüz gönderilmemiş talep. Gönderilince ve çıkışta silinir. |
| `talepler` | Gönderilmiş talepler ve durumları. |
| `sonTalepNo` | Talep numarası sayacı (silinen numaralar tekrar kullanılmaz). |
| `tema` | Açık / koyu tema seçimi. |

## Klasör yapısı

```
mta-atolye-takip/
├── index.html
├── giris.html
├── katalog.html
├── talep.html
├── talepler.html
├── urun-yonetimi.html
├── css/
│   └── style.css
├── js/
│   ├── menu.js            Telefonda menüyü açıp kapatma
│   ├── tema.js            Açık / koyu tema
│   ├── slayt.js           Ana sayfa slaytı
│   ├── oturum.js          Kullanıcılar, oturum, role göre menü
│   ├── veri.js            Ürünler, taslak ve talepler için localStorage
│   ├── dogrulama.js       Form hatalarını gösterme
│   ├── giris.js           Giriş ve kayıt formları
│   ├── katalog.js         Listeleme, arama, filtre, detay, talebe ekleme
│   ├── kamera.js          Kamera ile etiket arama
│   ├── talep.js           Talep oluşturma
│   ├── talepler.js        Talep listesi, onay, teslim, silme
│   └── urun-yonetimi.js   Ürün ekleme, düzenleme, silme
└── assets/
    └── mta-arkaplansiz.png
```

## Ders isterleri

| İster | Projede |
|---|---|
| En az 4–5 sayfa, ortak menü | 6 sayfa, hepsinde aynı `nav` menüsü. |
| Semantik etiketler | `header`, `nav`, `main`, `section`, `article`, `footer`, `address`, `dialog`. |
| En az bir tablo | Çalışma saatleri, talep taslağı, talepler, ürün listesi. |
| En az bir form | Giriş, yönetici girişi, kayıt, katalog araması, talep, ürün ekleme, etiket kodu. |
| Harici CSS, Flexbox / Grid | `css/style.css`; Flexbox (üst kısım, menü, formlar), Grid (ürün ve özellik kartları). |
| Medya sorgusu ile mobil uyum | 700 px altında açılır menü, alt alta düzen, kaydırılabilir tablolar, büyük düğmeler. |
| DOM işlemleri ve olaylar | `createElement`, `appendChild`, `classList`, `textContent`; `click`, `input`, `change`, `submit` olayları. |
| JavaScript ile form doğrulama | Giriş, kayıt, talep, ürün ve etiket formları. |
| Ekleme, listeleme, güncelleme, silme | Ürünler (Ürün Yönetimi) ve talepler (Talep Oluştur + Talepler), localStorage'da. |

## Haftalık ilerleme

| Hafta | Yapılanlar |
|---|---|
| 1 | Depo, README, ana sayfanın semantik HTML iskeleti, menü, logo, çalışma saatleri tablosu. |
| 2 | Diğer beş sayfanın HTML iskeleti, harici CSS, Flexbox/Grid, medya sorgusu, menü düğmesi. |
| 3 | Katalog: ürünlerin localStorage'a kaydı ve JavaScript ile listelenmesi, arama, kategori filtresi, detay penceresi. |
| 4 | Giriş ve kayıt formları, JavaScript ile doğrulama, öğrenci/yönetici girişi, oturum, role göre menü. |
| 5 | Talep oluşturma: talebe ekleme/çıkarma, stok sınırı, amaç doğrulaması, talebin kaydı. |
| 6 | Talepler: listeleme, durum filtresi, onay/red/teslim, silme. |
| 7 | Ürün yönetimi: ekleme, düzenleme, silme; teslimde stoğun azalması. |
| 8 | Kamera ile etiket arama, ana sayfa slaytı, açık/koyu tema, erişilebilirlik ve mobil iyileştirmeler. |
| 9 | Genel test ve hata düzeltmeleri, README'nin tamamlanması, GitHub Pages yayını. |

## Bilinen sınırlamalar

- Giriş sistemi eğitim amaçlı bir simülasyondur. Kullanıcı bilgileri ve oturum tarayıcının localStorage alanında tutulur; şifreler şifrelenmez ve gerçek bir güvenlik sağlanmaz.
- Menüdeki sayfaların gizlenmesi yalnız görünümle ilgilidir; gerçek yetki kontrolü bir sunucu gerektirir.
- Veriler yalnız kullanılan tarayıcıda durur; başka bir tarayıcı ya da cihazda site örnek ürünlerle baştan başlar.
- Kamera görüntüsündeki yazı otomatik okunmaz; etiketteki kod kullanıcı tarafından yazılır.
