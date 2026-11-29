function hataYaz(kutu, mesaj) {
  kutu.nextElementSibling.textContent = mesaj;

  if (mesaj === "") {
    kutu.removeAttribute("aria-invalid");
  } else {
    kutu.setAttribute("aria-invalid", "true");
  }
}

function alaniKontrolEt(kutu, dogruMu, mesaj) {
  if (dogruMu) {
    hataYaz(kutu, "");
  } else {
    hataYaz(kutu, mesaj);
  }
  return dogruMu;
}
