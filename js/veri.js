const URUN_ANAHTARI = "urunler";
const TALEP_ANAHTARI = "talepler";
const SON_TALEP_NO_ANAHTARI = "sonTalepNo";

const ORNEK_URUNLER = [
  { kod: "EL-001", ad: "Arduino Uno", kategori: "Elektronik", stok: 12, aciklama: "Prototip ve temel kontrol deneyleri için geliştirme kartı." },
  { kod: "EL-002", ad: "Sensör seti", kategori: "Elektronik", stok: 5, aciklama: "Sıcaklık, mesafe ve ışık sensörlerinden oluşan başlangıç seti." },
  { kod: "RO-002", ad: "Servo motor", kategori: "Robotik", stok: 8, aciklama: "Robot kol ve hareketli projeler için küçük servo motor." },
  { kod: "RO-003", ad: "Robot şasi kiti", kategori: "Robotik", stok: 2, aciklama: "İki tekerlekli gezgin robot yapmak için gövde kiti." },
  { kod: "OL-001", ad: "Dijital multimetre", kategori: "Ölçüm", stok: 3, aciklama: "Gerilim, akım ve direnç ölçümü için el tipi cihaz." },
  { kod: "OL-002", ad: "Kumpas", kategori: "Ölçüm", stok: 4, aciklama: "Parça boyutlarını hassas ölçmek için." },
  { kod: "EA-001", ad: "Hassas tornavida seti", kategori: "El aletleri", stok: 0, aciklama: "Küçük parçaların sökülüp takılması için." },
  { kod: "EA-002", ad: "Lehim istasyonu", kategori: "El aletleri", stok: 6, aciklama: "Elektronik devre lehimleme işleri için ayarlı istasyon." },
];

function urunleriKaydet(urunler) {
  localStorage.setItem(URUN_ANAHTARI, JSON.stringify(urunler));
}

function urunleriGetir() {
  const kayit = localStorage.getItem(URUN_ANAHTARI);

  if (kayit === null) {
    urunleriKaydet(ORNEK_URUNLER);
    return ORNEK_URUNLER;
  }

  return JSON.parse(kayit);
}

function urunBul(kod) {
  return urunleriGetir().find(function (urun) {
    return urun.kod === kod;
  });
}

function listeyiGetir(anahtar) {
  const kayit = localStorage.getItem(anahtar);
  if (kayit === null) {
    return [];
  }
  return JSON.parse(kayit);
}

function listeyiKaydet(anahtar, liste) {
  localStorage.setItem(anahtar, JSON.stringify(liste));
}

function taslagiGetir() {
  return listeyiGetir(TASLAK_ANAHTARI);
}

function taslagiKaydet(taslak) {
  listeyiKaydet(TASLAK_ANAHTARI, taslak);
}

function talepleriGetir() {
  return listeyiGetir(TALEP_ANAHTARI);
}

function talepleriKaydet(talepler) {
  listeyiKaydet(TALEP_ANAHTARI, talepler);
}

function yeniTalepNo() {
  const sayi = Number(localStorage.getItem(SON_TALEP_NO_ANAHTARI)) + 1;
  localStorage.setItem(SON_TALEP_NO_ANAHTARI, sayi);
  return "T-" + String(sayi).padStart(3, "0");
}

function stokYeterliMi(kalemler) {
  return kalemler.every(function (kalem) {
    const urun = urunBul(kalem.kod);
    return urun !== undefined && urun.stok >= kalem.adet;
  });
}

function stoktanDus(kalemler) {
  const urunler = urunleriGetir();
  kalemler.forEach(function (kalem) {
    const urun = urunler.find(function (u) {
      return u.kod === kalem.kod;
    });
    urun.stok = urun.stok - kalem.adet;
  });
  urunleriKaydet(urunler);
}
