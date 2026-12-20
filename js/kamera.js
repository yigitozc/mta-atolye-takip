const kameraDugmesi = document.querySelector("#kamera-dugmesi");
const kameraPenceresi = document.querySelector("#kamera-penceresi");
const kameraGoruntusu = document.querySelector("#kamera-goruntusu");
const kameraMesaji = document.querySelector("#kamera-mesaji");
const etiketFormu = document.querySelector("#etiket-formu");
const etiketKutusu = document.querySelector("#etiket-kodu");
const kameraKapatDugmesi = document.querySelector("#kamera-kapat");

const ETIKET_KALIBI = /^([A-Z]{2}-\d{3})(-\d{2})?$/;
let kameraAkisi = null;

function kameraMesajiYaz(mesaj) {
  kameraMesaji.textContent = mesaj;
  kameraMesaji.hidden = mesaj === "";
}

async function kamerayiAc() {
  kameraMesajiYaz("");

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    kameraMesajiYaz("Bu tarayıcı kamerayı desteklemiyor. Etiketteki kodu elle yazabilirsin.");
    return;
  }

  try {
    kameraAkisi = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });

    if (!kameraPenceresi.open) {
      kamerayiKapat();
      return;
    }

    kameraGoruntusu.srcObject = kameraAkisi;
  } catch (hata) {
    kameraMesajiYaz("Kameraya erişilemedi (izin verilmedi ya da kamera yok). Etiketteki kodu elle yazabilirsin.");
  }
}

function kamerayiKapat() {
  if (kameraAkisi !== null) {
    kameraAkisi.getTracks().forEach(function (iz) {
      iz.stop();
    });
    kameraAkisi = null;
  }
  kameraGoruntusu.srcObject = null;
}

kameraDugmesi.addEventListener("click", function () {
  etiketFormu.reset();
  hataYaz(etiketKutusu, "");
  kameraPenceresi.showModal();
  kamerayiAc();
});

kameraKapatDugmesi.addEventListener("click", function () {
  kamerayiKapat();
  kameraPenceresi.close();
});

kameraPenceresi.addEventListener("close", kamerayiKapat);

etiketFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const kod = etiketKutusu.value.trim().toUpperCase();
  const eslesme = kod.match(ETIKET_KALIBI);

  if (eslesme === null) {
    hataYaz(etiketKutusu, "Kod RO-002 ya da RO-002-02 biçiminde olmalı.");
    return;
  }

  aramaKutusu.value = eslesme[1];
  kategoriSecimi.value = "";
  urunleriListele();
  kamerayiKapat();
  kameraPenceresi.close();
});
