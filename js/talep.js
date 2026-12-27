const talepDurumu = document.querySelector("#talep-durumu");
const bosTaslak = document.querySelector("#bos-taslak");
const taslakAlani = document.querySelector("#taslak-alani");
const taslakSatirlari = document.querySelector("#taslak-satirlari");
const adetUyarisi = document.querySelector("#adet-uyarisi");
const talepFormu = document.querySelector("#talep-formu");
const amacKutusu = document.querySelector("#amac");
const tarihKutusu = document.querySelector("#tarih");

function durumYaz(mesaj) {
  talepDurumu.textContent = mesaj;
  talepDurumu.hidden = mesaj === "";
}

function bugununTarihi() {
  const bugun = new Date();
  const ay = String(bugun.getMonth() + 1).padStart(2, "0");
  const gun = String(bugun.getDate()).padStart(2, "0");
  return bugun.getFullYear() + "-" + ay + "-" + gun;
}

function hucreEkle(satir, yazi) {
  const hucre = document.createElement("td");
  hucre.textContent = yazi;
  satir.appendChild(hucre);
  return hucre;
}

function adetiGuncelle(kod, adetKutusu) {
  const urun = urunBul(kod);
  let adet = Number(adetKutusu.value);

  if (!Number.isInteger(adet) || adet < 1) {
    adet = 1;
    adetUyarisi.textContent = "Adet en az 1 olmalı.";
  } else if (adet > urun.stok) {
    adet = urun.stok;
    adetUyarisi.textContent = urun.ad + " için en fazla " + urun.stok + " adet seçebilirsin.";
  } else {
    adetUyarisi.textContent = "";
  }

  adetKutusu.value = adet;

  const taslak = taslagiGetir();
  const kalem = taslak.find(function (k) {
    return k.kod === kod;
  });
  kalem.adet = adet;
  taslagiKaydet(taslak);
}

function urunuCikar(kod) {
  const taslak = taslagiGetir().filter(function (k) {
    return k.kod !== kod;
  });
  taslagiKaydet(taslak);
  adetUyarisi.textContent = "";
  tabloyuCiz();
}

function satirOlustur(kalem) {
  const urun = urunBul(kalem.kod);
  const satir = document.createElement("tr");

  hucreEkle(satir, urun.ad);
  hucreEkle(satir, urun.kod);
  hucreEkle(satir, urun.stok);

  const adetKutusu = document.createElement("input");
  adetKutusu.type = "number";
  adetKutusu.min = 1;
  adetKutusu.max = urun.stok;
  adetKutusu.value = kalem.adet;
  adetKutusu.setAttribute("aria-label", urun.ad + " adedi");
  adetKutusu.addEventListener("change", function () {
    adetiGuncelle(kalem.kod, adetKutusu);
  });
  hucreEkle(satir, "").appendChild(adetKutusu);

  const cikarDugmesi = document.createElement("button");
  cikarDugmesi.type = "button";
  cikarDugmesi.textContent = "Çıkar";
  cikarDugmesi.addEventListener("click", function () {
    urunuCikar(kalem.kod);
  });
  hucreEkle(satir, "").appendChild(cikarDugmesi);

  return satir;
}

function tabloyuCiz() {
  const taslak = taslagiGetir().filter(function (k) {
    return urunBul(k.kod) !== undefined;
  });
  taslagiKaydet(taslak);

  taslakSatirlari.innerHTML = "";
  taslak.forEach(function (kalem) {
    taslakSatirlari.appendChild(satirOlustur(kalem));
  });

  taslakAlani.hidden = taslak.length === 0;
  bosTaslak.hidden = taslak.length > 0;
}

talepFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const oturum = oturumuGetir();
  if (oturum === null || oturum.rol !== "ogrenci") {
    durumYaz("Talep göndermek için öğrenci hesabınla giriş yapmalısın.");
    return;
  }

  const taslak = taslagiGetir();
  if (taslak.length === 0) {
    durumYaz("Talebine en az bir ürün eklemelisin.");
    return;
  }

  const amac = amacKutusu.value.trim();
  const tarih = tarihKutusu.value;

  const amacDogru = alaniKontrolEt(amacKutusu, amac.length >= 10, "Kullanım amacını en az 10 karakterle yaz.");
  const tarihDogru = alaniKontrolEt(tarihKutusu, tarih !== "" && tarih >= bugununTarihi(), "Bugün veya sonraki bir tarih seç.");
  if (!amacDogru || !tarihDogru) {
    return;
  }

  const stoguAsan = taslak.find(function (k) {
    return k.adet > urunBul(k.kod).stok;
  });
  if (stoguAsan !== undefined) {
    durumYaz("Bazı ürünlerin adedi stoktan fazla. Adetleri kontrol et.");
    return;
  }

  const talepNo = yeniTalepNo();
  const talepler = talepleriGetir();

  talepler.push({
    no: talepNo,
    ogrenciNo: oturum.kimlik,
    ogrenciAdi: oturum.ad,
    urunler: taslak.map(function (k) {
      return { kod: k.kod, ad: urunBul(k.kod).ad, adet: k.adet };
    }),
    amac: amac,
    teslimTarihi: tarih,
    olusturmaTarihi: new Date().toLocaleDateString("tr-TR"),
    durum: "Bekliyor",
  });
  talepleriKaydet(talepler);

  taslagiKaydet([]);
  talepFormu.reset();
  tabloyuCiz();
  durumYaz("Talebin alındı. Talep numaran: " + talepNo + ". Durumunu Talepler sayfasından takip edebilirsin.");
});

tarihKutusu.min = bugununTarihi();
tabloyuCiz();

const acikOturum = oturumuGetir();
if (acikOturum === null || acikOturum.rol !== "ogrenci") {
  durumYaz("Talep oluşturmak için öğrenci hesabınla giriş yapmalısın.");
}
