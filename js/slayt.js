const slaytlar = document.querySelectorAll(".slayt");
const oncekiDugmesi = document.querySelector("#onceki-slayt");
const sonrakiDugmesi = document.querySelector("#sonraki-slayt");
const durdurDugmesi = document.querySelector("#slayt-durdur");
const slaytSayaci = document.querySelector("#slayt-sayaci");

let aktifSlayt = 0;
let zamanlayici = null;

function slaytGoster(sira) {
  aktifSlayt = (sira + slaytlar.length) % slaytlar.length;

  slaytlar.forEach(function (slayt, i) {
    slayt.hidden = i !== aktifSlayt;
  });

  slaytSayaci.textContent = aktifSlayt + 1 + " / " + slaytlar.length;
}

function otomatikBaslat() {
  zamanlayici = setInterval(function () {
    slaytGoster(aktifSlayt + 1);
  }, 6000);
  durdurDugmesi.textContent = "Durdur";
}

function otomatikDurdur() {
  clearInterval(zamanlayici);
  zamanlayici = null;
  durdurDugmesi.textContent = "Başlat";
}

oncekiDugmesi.addEventListener("click", function () {
  slaytGoster(aktifSlayt - 1);
});

sonrakiDugmesi.addEventListener("click", function () {
  slaytGoster(aktifSlayt + 1);
});

durdurDugmesi.addEventListener("click", function () {
  if (zamanlayici === null) {
    otomatikBaslat();
  } else {
    otomatikDurdur();
  }
});

slaytGoster(0);

const hareketAzaltilsin = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (hareketAzaltilsin) {
  otomatikDurdur();
} else {
  otomatikBaslat();
}
