const talepBilgisi = document.querySelector("#talepler-bilgisi");
const filtreFormu = document.querySelector("#filtre-formu");
const durumSecimi = document.querySelector("#durum");
const talepSayisi = document.querySelector("#talep-sayisi");
const bosTalepler = document.querySelector("#bos-talepler");
const talepAlani = document.querySelector("#talep-alani");
const talepSatirlari = document.querySelector("#talep-satirlari");

const oturum = oturumuGetir();
const yoneticiMi = oturum !== null && oturum.rol === "yonetici";

function tarihiYaz(tarih) {
  return tarih.split("-").reverse().join(".");
}

function urunleriYaz(talep) {
  return talep.urunler
    .map(function (urun) {
      return urun.ad + " × " + urun.adet;
    })
    .join(", ");
}

function durumuGuncelle(no, yeniDurum) {
  const talepler = talepleriGetir();
  const talep = talepler.find(function (t) {
    return t.no === no;
  });
  talep.durum = yeniDurum;
  talepleriKaydet(talepler);
  talepleriListele();
}

function teslimEt(talep) {
  if (!stokYeterliMi(talep.urunler)) {
    alert(talep.no + " teslim edilemez: bazı ürünlerin stoğu yetersiz ya da ürün katalogdan silinmiş.");
    return;
  }

  stoktanDus(talep.urunler);
  durumuGuncelle(talep.no, "Teslim edildi");
}

function talebiSil(no) {
  const eminMi = confirm(no + " numaralı talebi silmek istediğine emin misin?");
  if (!eminMi) {
    return;
  }

  const talepler = talepleriGetir().filter(function (t) {
    return t.no !== no;
  });
  talepleriKaydet(talepler);
  talepleriListele();
}

function dugmeEkle(hucre, yazi, islem) {
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.textContent = yazi;
  dugme.addEventListener("click", islem);
  hucre.appendChild(dugme);
}

function islemleriEkle(hucre, talep) {
  if (yoneticiMi) {
    if (talep.durum === "Bekliyor") {
      dugmeEkle(hucre, "Onayla", function () {
        durumuGuncelle(talep.no, "Onaylandı");
      });
      dugmeEkle(hucre, "Reddet", function () {
        durumuGuncelle(talep.no, "Reddedildi");
      });
    } else if (talep.durum === "Onaylandı") {
      dugmeEkle(hucre, "Teslim edildi", function () {
        teslimEt(talep);
      });
    } else {
      dugmeEkle(hucre, "Sil", function () {
        talebiSil(talep.no);
      });
    }
  } else if (talep.durum === "Bekliyor") {
    dugmeEkle(hucre, "İptal et", function () {
      talebiSil(talep.no);
    });
  }

  if (hucre.children.length === 0) {
    hucre.textContent = "–";
  }
}

function hucreEkle(satir, yazi) {
  const hucre = document.createElement("td");
  hucre.textContent = yazi;
  satir.appendChild(hucre);
  return hucre;
}

function satirOlustur(talep) {
  const satir = document.createElement("tr");

  hucreEkle(satir, talep.no);
  hucreEkle(satir, talep.ogrenciAdi + " (" + talep.ogrenciNo + ")");
  hucreEkle(satir, urunleriYaz(talep));
  hucreEkle(satir, talep.amac);
  hucreEkle(satir, talep.olusturmaTarihi + " → " + tarihiYaz(talep.teslimTarihi));

  const durumEtiketi = document.createElement("span");
  durumEtiketi.className = "durum";
  durumEtiketi.dataset.durum = talep.durum;
  durumEtiketi.textContent = talep.durum;
  hucreEkle(satir, "").appendChild(durumEtiketi);

  islemleriEkle(hucreEkle(satir, ""), talep);

  return satir;
}

function talepleriListele() {
  const secilenDurum = durumSecimi.value;

  const gosterilecekler = talepleriGetir()
    .filter(function (talep) {
      const gorebilirMi = yoneticiMi || talep.ogrenciNo === oturum.kimlik;
      const durumUyuyor = secilenDurum === "" || talep.durum === secilenDurum;
      return gorebilirMi && durumUyuyor;
    })
    .reverse();

  talepSatirlari.innerHTML = "";
  gosterilecekler.forEach(function (talep) {
    talepSatirlari.appendChild(satirOlustur(talep));
  });

  talepSayisi.textContent = gosterilecekler.length + " talep listeleniyor";
  talepAlani.hidden = gosterilecekler.length === 0;
  bosTalepler.hidden = gosterilecekler.length > 0;
}

if (oturum === null) {
  talepBilgisi.textContent = "Talepleri görmek için giriş yapmalısın.";
  filtreFormu.hidden = true;
  talepAlani.hidden = true;
} else {
  if (yoneticiMi) {
    talepBilgisi.textContent = "Bütün talepler listeleniyor. Bekleyen talepleri onaylayabilir ya da reddedebilir, onaylananları teslim edildi olarak işaretleyebilirsin.";
  } else {
    talepBilgisi.textContent = "Yalnız kendi taleplerin listeleniyor. Henüz onaylanmamış talebini iptal edebilirsin.";
  }

  durumSecimi.addEventListener("change", talepleriListele);
  filtreFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();
  });
  talepleriListele();
}
