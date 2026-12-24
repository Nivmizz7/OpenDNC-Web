const TRANSLATIONS = {
  fr: {
    desc: "<strong>OpenDNC</strong> est un logiciel Windows de DNC (Direct Numerical Control) permettant de charger et transférer des programmes d'usinage (G-code / ISO) vers des machines-outils à commande numérique via liaison série RS-232, y compris en mode continu (Drip-Feed).",
    col_soft: "Logiciel",
    col_desc: "Description",
    col_link: "Téléchargement",
    opendnc_desc: "Logiciel DNC pour PC d'atelier Windows (installateur .exe + SHA-256).",
    tester_desc: "Outil portable de test RS-232 / simulation de réception CNC (.exe).",
    btn_dl: "Télécharger"
  },
  en: {
    desc: "<strong>OpenDNC</strong> is a Windows DNC (Direct Numerical Control) utility for loading and transferring machining programs (G-code / ISO) to CNC machine tools over RS-232 serial, including continuous Drip-Feed mode.",
    col_soft: "Software",
    col_desc: "Description",
    col_link: "Download",
    opendnc_desc: "DNC software for Windows shop-floor PCs (.exe installer + SHA-256).",
    tester_desc: "Portable RS-232 test tool / CNC receiver simulator (.exe).",
    btn_dl: "Download"
  }
};

function setLang(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  const btnFr = document.getElementById("btn-fr");
  const btnEn = document.getElementById("btn-en");
  if (btnFr && btnEn) {
    btnFr.classList.toggle("active-lang", lang === "fr");
    btnEn.classList.toggle("active-lang", lang === "en");
  }
  try {
    localStorage.setItem("opendnc_web_lang", lang);
  } catch (_) {}
}

(function init() {
  let saved = "fr";
  try {
    saved = localStorage.getItem("opendnc_web_lang") || "fr";
  } catch (_) {}
  setLang(saved);
})();
