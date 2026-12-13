const urunBilgisi = document.querySelector("#urun-bilgisi");
const formAlani = document.querySelector("#form-alani");
const listeAlani = document.querySelector("#liste-alani");
const formBasligi = document.querySelector("#form-basligi");
const urunFormu = document.querySelector("#urun-formu");
const adKutusu = document.querySelector("#urun-adi");
const kodKutusu = document.querySelector("#urun-kodu");
const kategoriSecimi = document.querySelector("#urun-kategori");
const stokKutusu = document.querySelector("#urun-stok");
const aciklamaKutusu = document.querySelector("#urun-aciklama");
const kaydetDugmesi = document.querySelector("#kaydet-dugmesi");
const vazgecDugmesi = document.querySelector("#vazgec-dugmesi");
const urunSayisi = document.querySelector("#urun-sayisi");
const urunSatirlari = document.querySelector("#urun-satirlari");

const KOD_KALIBI = /^[A-Z]{2}-\d{3}$/;
let duzenlenenKod = null;

function bilgiYaz(mesaj) {
  urunBilgisi.textContent = mesaj;
  urunBilgisi.hidden = mesaj === "";
}

function hatalariTemizle() {
  [adKutusu, kodKutusu, stokKutusu, aciklamaKutusu].forEach(function (kutu) {
    hataYaz(kutu, "");
  });
}

function formuSifirla() {
  duzenlenenKod = null;
  urunFormu.reset();
  hatalariTemizle();
  kodKutusu.readOnly = false;
  formBasligi.textContent = "Yeni ürün ekle";
  kaydetDugmesi.textContent = "Kaydet";
  vazgecDugmesi.hidden = true;
}

function duzenlemeyeBasla(urun) {
  duzenlenenKod = urun.kod;
  hatalariTemizle();
  adKutusu.value = urun.ad;
  kodKutusu.value = urun.kod;
  kodKutusu.readOnly = true;
  kategoriSecimi.value = urun.kategori;
  stokKutusu.value = urun.stok;
  aciklamaKutusu.value = urun.aciklama;

  formBasligi.textContent = "Ürünü düzenle: " + urun.kod;
  kaydetDugmesi.textContent = "Güncelle";
  vazgecDugmesi.hidden = false;
  bilgiYaz("");
  formAlani.scrollIntoView();
}

function urunuSil(kod) {
  const kullaniliyorMu = talepleriGetir().some(function (talep) {
    const acikMi = talep.durum === "Bekliyor" || talep.durum === "Onaylandı";
    const urunVarMi = talep.urunler.some(function (kalem) {
      return kalem.kod === kod;
    });
    return acikMi && urunVarMi;
  });

  if (kullaniliyorMu) {
    alert(kod + " silinemez: bekleyen ya da onaylanmış bir talepte kullanılıyor.");
    return;
  }

  const eminMi = confirm(kod + " kodlu ürünü silmek istediğine emin misin?");
  if (!eminMi) {
    return;
  }

  const urunler = urunleriGetir().filter(function (urun) {
    return urun.kod !== kod;
  });
  urunleriKaydet(urunler);

  if (duzenlenenKod === kod) {
    formuSifirla();
  }
  bilgiYaz(kod + " kodlu ürün silindi.");
  urunleriListele();
}

function dugmeEkle(hucre, yazi, islem) {
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.textContent = yazi;
  dugme.addEventListener("click", islem);
  hucre.appendChild(dugme);
}

function hucreEkle(satir, yazi) {
  const hucre = document.createElement("td");
  hucre.textContent = yazi;
  satir.appendChild(hucre);
  return hucre;
}

function satirOlustur(urun) {
  const satir = document.createElement("tr");

  hucreEkle(satir, urun.kod);
  hucreEkle(satir, urun.ad);
  hucreEkle(satir, urun.kategori);
  hucreEkle(satir, urun.stok);

  const islemHucresi = hucreEkle(satir, "");
  dugmeEkle(islemHucresi, "Düzenle", function () {
    duzenlemeyeBasla(urun);
  });
  dugmeEkle(islemHucresi, "Sil", function () {
    urunuSil(urun.kod);
  });

  return satir;
}

function urunleriListele() {
  const urunler = urunleriGetir();

  urunSatirlari.innerHTML = "";
  urunler.forEach(function (urun) {
    urunSatirlari.appendChild(satirOlustur(urun));
  });

  urunSayisi.textContent = urunler.length + " ürün kayıtlı";
}

urunFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const ad = adKutusu.value.trim();
  const kod = kodKutusu.value.trim().toUpperCase();
  const stokYazisi = stokKutusu.value;
  const stok = Number(stokYazisi);
  const aciklama = aciklamaKutusu.value.trim();

  const adDogru = alaniKontrolEt(adKutusu, ad.length >= 2, "Ürün adını yaz (en az 2 karakter).");
  const kodDogru = alaniKontrolEt(kodKutusu, KOD_KALIBI.test(kod), "Kod iki harf, tire ve üç rakam olmalı (ör. RO-002).");
  const stokDogru = alaniKontrolEt(stokKutusu, stokYazisi !== "" && Number.isInteger(stok) && stok >= 0, "Stok 0 ya da daha büyük bir tam sayı olmalı.");
  const aciklamaDogru = alaniKontrolEt(aciklamaKutusu, aciklama.length >= 5, "Kısa bir açıklama yaz (en az 5 karakter).");

  if (!adDogru || !kodDogru || !stokDogru || !aciklamaDogru) {
    return;
  }

  const urunler = urunleriGetir();

  if (duzenlenenKod === null) {
    const kodVarMi = urunler.some(function (urun) {
      return urun.kod === kod;
    });
    if (kodVarMi) {
      hataYaz(kodKutusu, "Bu kodla bir ürün zaten var.");
      return;
    }

    urunler.push({ kod: kod, ad: ad, kategori: kategoriSecimi.value, stok: stok, aciklama: aciklama });
    bilgiYaz(kod + " kodlu ürün eklendi.");
  } else {
    const urun = urunler.find(function (u) {
      return u.kod === duzenlenenKod;
    });
    urun.ad = ad;
    urun.kategori = kategoriSecimi.value;
    urun.stok = stok;
    urun.aciklama = aciklama;
    bilgiYaz(urun.kod + " kodlu ürün güncellendi.");
  }

  urunleriKaydet(urunler);
  formuSifirla();
  urunleriListele();
});

vazgecDugmesi.addEventListener("click", formuSifirla);

const oturum = oturumuGetir();
if (oturum === null || oturum.rol !== "yonetici") {
  bilgiYaz("Bu sayfa yalnız yönetici içindir. Ürünleri görmek için Katalog sayfasını kullanabilirsin.");
  formAlani.hidden = true;
  listeAlani.hidden = true;
} else {
  urunleriListele();
}
