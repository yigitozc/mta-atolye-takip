const TEMA_ANAHTARI = "tema";
const temaDugmesi = document.querySelector(".tema-dugmesi");

function temayiUygula(tema) {
  document.documentElement.dataset.tema = tema;

  if (tema === "koyu") {
    temaDugmesi.textContent = "Açık tema";
  } else {
    temaDugmesi.textContent = "Koyu tema";
  }
}

let kayitliTema = localStorage.getItem(TEMA_ANAHTARI);
if (kayitliTema === null) {
  const sistemKoyuMu = window.matchMedia("(prefers-color-scheme: dark)").matches;
  kayitliTema = sistemKoyuMu ? "koyu" : "acik";
}
temayiUygula(kayitliTema);

temaDugmesi.addEventListener("click", function () {
  const yeniTema = document.documentElement.dataset.tema === "koyu" ? "acik" : "koyu";
  localStorage.setItem(TEMA_ANAHTARI, yeniTema);
  temayiUygula(yeniTema);
});
